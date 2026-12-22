import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import type { Animation, Capture, Fingerprint, Frame, Mark, Part, Result, Target, Value } from "./types.ts";

export const title = (value: string) =>
  value
    .replace(/^-webkit-/, "")
    .split(/[-\s]/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

type Token = { color: number[] } | { number: number; unit: string } | { text: string };

const tokenRe = /rgba\(([\d.]+), ([\d.]+), ([\d.]+), ([\d.]+)\)|(-?\d*\.?\d+(?:e-?\d+)?)(px|ms|s|deg|%|em|rem)?|([^\d\s.,()-]+|[(),.-])/g;

function tokens(value: string): Token[] {
  const out: Token[] = [];
  for (const match of value.matchAll(tokenRe)) {
    if (match[1] !== undefined) out.push({ color: match.slice(1, 5).map(Number) });
    else if (match[5] !== undefined) {
      const unit = match[6] ?? "";
      const number = Number(match[5]);
      // A rem comes through unresolved where an animation's element has left the page, as Radix's closed popups do. Pages keep the 16px root.
      out.push(unit === "s" ? { number: number * 1000, unit: "ms" } : unit === "rem" ? { number: number * 16, unit: "px" } : { number, unit });
    } else out.push({ text: match[7] });
  }
  return out;
}

const equivalent: Record<string, string> = {
  normal: "0px",
  "matrix(1, 0, 0, 1, 0, 0)": "none",
  "0px none rgba(0, 0, 0, 0)": "none",
  round: "superellipse(1)",
};

const tolerance = (unit: string) => (unit === "px" || unit === "%" || unit === "deg" ? 0.5 : unit === "ms" ? 0 : 0.001);

export function same(property: string, reference: string, rebuild: string, slack = 0) {
  if (reference === rebuild) return true;
  const scale = (value: string) => (property === "transform" ? value.replace(/scale\(\s*([^,()]+?)\s*\)/g, "scale($1, $1)") : value);
  const a = scale(equivalent[reference] ?? reference);
  const b = scale(equivalent[rebuild] ?? rebuild);
  if (a === b) return true;
  if (property === "letter-spacing" && [a, b].every((v) => v === "0px" || v === "normal")) return true;
  const ta = tokens(a);
  const tb = tokens(b);
  if (ta.length !== tb.length) return false;
  return ta.every((x, i) => {
    const y = tb[i];
    if ("color" in x && "color" in y) {
      const alpha = Math.max(x.color[3], y.color[3]);
      if (alpha <= 0.01) return true;
      const channel = Math.max(1, Math.min(16, Math.round(1.5 / Math.max(alpha, 0.01))));
      return (
        x.color.slice(0, 3).every((c, j) => Math.abs(c - y.color[j]) <= channel) && Math.abs(x.color[3] - y.color[3]) <= 0.01
      );
    }
    if ("number" in x && "number" in y) return x.unit === y.unit && Math.abs(x.number - y.number) <= tolerance(x.unit) + slack;
    if ("text" in x && "text" in y) return x.text === y.text;
    return false;
  });
}

const zero = (value = "") => value === "" || /^0(px|s)?(, 0(px|s)?)*$/.test(value);

const TEXT = [
  "color",
  "font-size",
  "font-weight",
  "font-style",
  "line-height",
  "letter-spacing",
  "text-transform",
  "text-decoration-line",
  "font-feature-settings",
  "font-variation-settings",
  "font-variant-numeric",
];
const TRANSITION = ["transition-property", "transition-duration", "transition-timing-function", "transition-delay"];

const hiddenBorder = (styles: Styles, side: string) =>
  zero(styles[`border-${side}-width`]) || styles[`border-${side}-style`] === "none" || rgba(styles[`border-${side}-color`])[3] === 0;
const hiddenOutline = (styles: Styles) => styles["outline-style"] === "none" || zero(styles["outline-width"]);
const focusRing = (styles: Styles) =>
  styles["outline-style"] === "auto" && /^rgba\((0, 95, 204|153, 200, 255|16, 16, 16|238, 238, 238), 1\)$/.test(styles["outline-color"] ?? "");

function irrelevant(property: string, reference: Styles, rebuild: Styles) {
  const side = property.match(/^border-(top|right|bottom|left)-(width|color|style)$/)?.[1];
  if (side) return hiddenBorder(reference, side) && hiddenBorder(rebuild, side);
  if (property === "outline-color" && focusRing(reference) && focusRing(rebuild)) return true;
  if (/^outline-(color|width|offset|style)$/.test(property)) return hiddenOutline(reference) && hiddenOutline(rebuild);
  // Where the fill stops only shows under a border that lets it through.
  if (property === "background-clip") return !(clipped(reference) || clipped(rebuild)) || clipped(reference) === clipped(rebuild);
  if (property === "mix-blend-mode") return [reference, rebuild].every((styles) => !paints(styles));
  return false;
}

type Styles = Record<string, string>;

const clipped = (styles: Styles) =>
  styles["background-clip"] === "padding-box" &&
  (rgba(styles["background-color"])[3] > 0 || (styles["background-image"] ?? "none") !== "none") &&
  ["top", "right", "bottom", "left"].some((side) => !zero(styles[`border-${side}-width`]) && styles[`border-${side}-style`] !== "none" && rgba(styles[`border-${side}-color`])[3] < 1);

const covers = (styles?: Styles) =>
  !!styles &&
  styles.content !== "none" &&
  styles.position === "absolute" &&
  ["top", "right", "bottom", "left"].every((side) => styles[side] === "0px");

const rgba = (value = "") => value.match(/rgba\(([\d.]+), ([\d.]+), ([\d.]+), ([\d.]+)\)/)?.slice(1, 5).map(Number) ?? [0, 0, 0, 0];

const layers = (value = "") => value.split(/,(?![^(]*\))/).map((layer) => layer.trim()).filter(Boolean);

const shadowOf = (value = "") =>
  layers(value)
    .filter((layer) => layer !== "none" && rgba(layer)[3] > 0 && /[1-9]/.test(layer.replace(/rgba\([^)]*\)/, "")))
    .join(", ") || "none";

const paints = (styles: Styles) =>
  Number(styles.opacity ?? 1) > 0 &&
  (rgba(styles["background-color"])[3] > 0 ||
    shadowOf(styles["box-shadow"]) !== "none" ||
    (styles["background-image"] ?? "none") !== "none" ||
    ["top", "right", "bottom", "left"].some(
      (side) =>
        !zero(styles[`border-${side}-width`]) &&
        styles[`border-${side}-style`] !== "none" &&
        rgba(styles[`border-${side}-color`])[3] > 0,
    ) ||
    (styles["outline-style"] ?? "none") !== "none" ||
    !/^(""|none|normal)?$/.test(styles.content ?? ""));

function transitions(styles: Styles, unseen: (property: string) => boolean = () => false) {
  const list = (name: string) => layers(styles[name]);
  const properties = list("transition-property");
  const durations = list("transition-duration");
  const easings = list("transition-timing-function");
  const delays = list("transition-delay");
  const at = (values: string[], i: number) => values[i % Math.max(values.length, 1)] ?? "";
  return (
    properties
      .map((property, i) => ({ property, duration: at(durations, i), easing: at(easings, i), delay: at(delays, i) }))
      .filter(({ property, duration }) => !zero(duration) && !property.startsWith("--") && !unseen(property))
      .sort((a, b) => a.property.localeCompare(b.property))
      .map(({ property, duration, easing, delay }) => `${property} ${duration} ${easing} ${delay}`)
      .join(", ") || "none"
  );
}

function over(top: number[], bottom: number[]) {
  const alpha = top[3] + bottom[3] * (1 - top[3]);
  if (alpha === 0) return [0, 0, 0, 0];
  const channel = (i: number) => Math.round((top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / alpha);
  return [channel(0), channel(1), channel(2), Math.round(alpha * 1000) / 1000];
}

function paint(fingerprint: Fingerprint) {
  let fill = rgba(fingerprint.styles["background-color"]);
  const shadows = [fingerprint.styles["box-shadow"]];
  for (const layer of Object.values(fingerprint.pseudo).filter(covers)) {
    const opacity = Number(layer.opacity ?? 1);
    const [r, g, b, a] = rgba(layer["background-color"]);
    fill = over([r, g, b, a * opacity], fill);
    if (opacity > 0) shadows.push(layer["box-shadow"]);
  }
  // A layer blended with the page only equals another one blended the same way.
  const blend = [fingerprint.styles, ...Object.values(fingerprint.pseudo).filter(covers)]
    .filter((styles) => rgba(styles["background-color"])[3] > 0)
    .map((styles) => styles["mix-blend-mode"] ?? "normal")
    .filter((mode) => mode !== "normal")
    .join(" ") || "normal";
  return { fill: `rgba(${fill.join(", ")})`, shadow: shadowOf(shadows.join(", ")), blend };
}

const lined = ({ box, styles, marks }: Fingerprint) => {
  const [first] = marks ?? [];
  return (
    first?.kind === "box" &&
    first.x === 0 &&
    first.y === 0 &&
    Math.abs(first.width - box.width) < 0.5 &&
    Math.abs(first.height - box.height) < 0.5 &&
    rgba(first.styles["background-color"])[3] > 0 &&
    (first.styles["background-image"] ?? "none") === "none" &&
    shadowOf(`${first.styles["box-shadow"]}, ${first.over ?? "none"}`) === "none" &&
    ["top", "right", "bottom", "left"].every((side) => hiddenBorder(first.styles, side)) &&
    ["top-left", "top-right", "bottom-right", "bottom-left"].every((corner) => first.styles[`border-${corner}-radius`] === styles[`border-${corner}-radius`])
  );
};

const lift = (fingerprint: Fingerprint): Fingerprint => {
  if (!lined(fingerprint)) return fingerprint;
  const [{ styles }, ...marks] = fingerprint.marks!;
  const [r, g, b, a] = rgba(styles["background-color"]);
  const fill = over([r, g, b, a * Number(styles.opacity ?? 1)], rgba(fingerprint.styles["background-color"]));
  // A shadow laid over that fill on a layer of the same size, such as a pressed button's inset, is the component's own shadow too.
  const [next] = marks;
  const { box } = fingerprint;
  const shade =
    next?.kind === "box" &&
    next.x === 0 &&
    next.y === 0 &&
    Math.abs(next.width - box.width) < 0.5 &&
    Math.abs(next.height - box.height) < 0.5 &&
    rgba(next.styles["background-color"])[3] === 0 &&
    (next.styles["background-image"] ?? "none") === "none" &&
    ["top", "right", "bottom", "left"].every((side) => hiddenBorder(next.styles, side)) &&
    shadowOf(`${next.styles["box-shadow"]}, ${next.over ?? "none"}`) !== "none"
      ? shadowOf(`${next.styles["box-shadow"]}, ${next.over ?? "none"}`)
      : undefined;
  const shadow = [shadowOf(fingerprint.styles["box-shadow"]), shade ?? "none"].filter((layer) => layer !== "none").join(", ") || "none";
  return {
    ...fingerprint,
    styles: { ...fingerprint.styles, "background-color": `rgba(${fill.join(", ")})`, ...(shade ? { "box-shadow": shadow } : {}) },
    marks: shade ? marks.slice(1) : marks,
  };
};

const family = (font: string) =>
  /^(\.SF NS|SF Pro|SF Pro Text|SF Pro Display|System Font)$/.test(font)
    ? "San Francisco"
    : font.replace(/ (Thin|Extra ?Light|Light|Regular|Medium|Semi ?Bold|Bold|Extra ?Bold|Black|Variable)$/i, "");

type Context = { folded?: string[]; merged?: string[]; text?: boolean; children?: number; transitions?: boolean; pill?: number; marked?: boolean; whole?: boolean; snap?: { width: number; height: number } };

function snapOf(reference: Styles, rebuild: Styles) {
  const side = (edge: string) => {
    const a = parseFloat(reference[`border-${edge}-width`] ?? "");
    const b = parseFloat(rebuild[`border-${edge}-width`] ?? "");
    return a > 0 && a < 1 && b === 1 ? 1 - a : 0;
  };
  return { width: side("left") + side("right"), height: side("top") + side("bottom") };
}

function compareStyles(label: string, part: Part, reference: Styles, rebuild: Styles, context: Context = {}) {
  const values: Value[] = [];
  const skip = new Set([...(part.ignore ?? []), ...(context.folded ?? []), ...(context.merged ?? []), ...TRANSITION]);
  if (!part.compareWidth && !context.whole) skip.add("width");
  if (context.text === false) for (const property of TEXT) skip.add(property);
  if (context.children !== undefined && context.children <= 1) skip.add("row-gap").add("column-gap");
  const slackOf = (property: string) => (property === "width" || property === "height" ? (context.snap?.[property] ?? 0) : 0);
  const row = (property: string, a: string, b: string, compare = property) =>
    values.push({ property: `${label} ${property}`, reference: a, rebuild: b, status: same(compare, a, b, slackOf(compare)) ? "Match" : "Differs" });
  for (const property of Object.keys(reference)) {
    if (skip.has(property) || irrelevant(property, reference, rebuild)) continue;
    const a = reference[property] ?? "";
    const b = rebuild[property] ?? "";
    // An svg drawn as a background is compared as an icon mark, wherever the other side draws it.
    if (property === "background-image" && context.marked && [a, b].every((v) => v === "none" || v.includes("data:image/svg+xml"))) continue;
    if (property === "box-shadow") row(title(property), shadowOf(a), shadowOf(b), property);
    else if (/^min-(height|width)$/.test(property) && [a, b].every((v) => v === "auto" || v === "0px")) continue;
    else if (/radius$/.test(property) && context.pill && [a, b].every((v) => parseFloat(v) >= context.pill!)) continue;
    else row(title(property), a, b, property);
  }
  if (context.transitions !== false && !part.ignore?.includes("transition")) {
    const borders = ["top", "right", "bottom", "left"].every((side) => hiddenBorder(reference, side) && hiddenBorder(rebuild, side));
    const unseen = (property: string) =>
      (borders && /^border(-color)?$/.test(property)) || (!!context.folded?.length && /^(background-color|box-shadow)$/.test(property));
    row("Transition", transitions(reference, unseen), transitions(rebuild, unseen), "transition");
  }
  return values;
}

function compareFingerprint(part: Part, reference: Fingerprint | null, rebuild: Fingerprint | null, target: Target): Value[] {
  if (!reference) return [{ property: `${part.name}`, reference: "not captured", rebuild: rebuild ? "found" : "not found", status: "Not Verified" }];
  if (!rebuild) return [{ property: `${part.name}`, reference: "found", rebuild: `${part.replica} not found`, status: "Differs" }];

  // A child that fills the whole component is the component's own fill, wherever the other side paints it directly.
  if (lined(reference) !== lined(rebuild)) [reference, rebuild] = [lift(reference), lift(rebuild)];

  const known = [reference.layout, rebuild.layout].filter((layout) => layout !== undefined);
  const text = known.length ? known.some((layout) => layout.text) : undefined;
  const children = known.length ? Math.min(...known.map((layout) => layout.children)) : undefined;
  const animated = target.motion?.part === part.name;

  const pseudoPart = /::(before|after)$/.test(part.reference) || /::(before|after)$/.test(part.replica);
  const pseudos = pseudoPart ? [] : [...new Set([...Object.keys(reference.pseudo), ...Object.keys(rebuild.pseudo)])];
  const layered = pseudos.some((pseudo) => covers(reference.pseudo[pseudo]) || covers(rebuild.pseudo[pseudo]));
  const folded = layered ? ["background-color", "box-shadow", "mix-blend-mode"] : [];
  const pill = Math.min(reference.box.width, reference.box.height, rebuild.box.width, rebuild.box.height) / 2 || undefined;
  const snap = snapOf(reference.styles, rebuild.styles);
  // An empty box that paints only a fill looks the same whether its strength is in opacity or in the fill's
  // alpha (ui-sdk owns a drawer backdrop's opacity, so its dim moves into the colour). Compare the product.
  const flat = (fingerprint: Fingerprint) =>
    children === 0 &&
    text === false &&
    shadowOf(fingerprint.styles["box-shadow"]) === "none" &&
    ["top", "right", "bottom", "left"].every((side) => hiddenBorder(fingerprint.styles, side));
  const faded =
    !layered &&
    flat(reference) &&
    flat(rebuild) &&
    reference.styles.opacity !== undefined &&
    reference.styles.opacity !== rebuild.styles.opacity &&
    !part.ignore?.some((property) => property === "opacity" || property === "background-color");
  const merged = faded ? ["opacity", "background-color"] : [];
  // A specimen holds the same content as the real example, so its overall width has to agree as well.
  const whole = !!(reference.marks && rebuild.marks) && /[?&]specimen=/.test(target.replica?.url ?? "");
  const values = compareStyles(part.name, part, reference.styles, rebuild.styles, { folded, merged, text, children, transitions: !animated, pill, snap, marked: !!(reference.marks && rebuild.marks), whole });
  if (faded) {
    const effective = (styles: Styles) => {
      const [r, g, b, a] = rgba(styles["background-color"]);
      return `rgba(${r}, ${g}, ${b}, ${Math.round(a * Number(styles.opacity ?? 1) * 1000) / 1000})`;
    };
    const a = effective(reference.styles);
    const b = effective(rebuild.styles);
    values.push({ property: `${part.name} Fill`, reference: a, rebuild: b, status: same("background-color", a, b) ? "Match" : "Differs" });
  }
  if (layered) {
    const a = paint(reference);
    const b = paint(rebuild);
    if (!part.ignore?.includes("background-color"))
      values.push({ property: `${part.name} Fill`, reference: a.fill, rebuild: b.fill, status: same("background-color", a.fill, b.fill) ? "Match" : "Differs" });
    if (a.blend !== b.blend && reference.styles["mix-blend-mode"] !== undefined)
      values.push({ property: `${part.name} Blend`, reference: a.blend, rebuild: b.blend, status: "Differs" });
    if (!part.ignore?.includes("box-shadow"))
      values.push({ property: `${part.name} Shadow`, reference: a.shadow, rebuild: b.shadow, status: same("box-shadow", a.shadow, b.shadow) ? "Match" : "Differs" });
  }
  const elsewhere = (pseudo: string) => target.parts.some((other) => other !== part && [other.reference, other.replica].some((s) => s.endsWith(pseudo)));
  const marked = reference.marks && rebuild.marks && !part.ignore?.includes("marks");
  for (const pseudo of pseudos) {
    const label = `${part.name} ${pseudo}`;
    const a = reference.pseudo[pseudo];
    const b = rebuild.pseudo[pseudo];
    // Marks already place every pseudo-element that isn't a full cover, whatever draws it on the other side.
    if (marked && pseudo !== "::placeholder" && !covers(a) && !covers(b)) continue;
    if (!a || !b) {
      const present = a ?? b;
      // A hidden one only holds room open, which the part's own size already shows.
      if (present.visibility === "hidden") continue;
      if (pseudo === "::placeholder" || elsewhere(pseudo) || covers(present) || !paints(present)) continue;
      values.push({ property: label, reference: a ? "present" : "absent", rebuild: b ? "present" : "absent", status: "Differs" });
      continue;
    }
    if (pseudo !== "::placeholder" && !paints(a) && !paints(b)) continue;
    const cover = covers(a) || covers(b);
    values.push(
      ...compareStyles(label, part, a, b, {
        folded: cover ? [...folded, "opacity"] : [],
        text: pseudo === "::placeholder" ? true : !/^(""|none|normal)?$/.test(a.content ?? b.content ?? ""),
        children: 0,
        transitions: !animated,
        pill: cover ? pill : undefined,
        snap,
      }),
    );
  }
  if (marked) {
    const [theirs, ours] = [reference.marks!, rebuild.marks!].map((marks) => joinLayers(joinBoxes(joinStripes(joinRuns(marks)))));
    const expected = unfold(theirs).filter(shows);
    values.push(...compareMarks(part, expected, unfold(ours, expected).filter(shows)));
  }
  const fontA = reference.fonts[0];
  const fontB = rebuild.fonts[0] ?? "none";
  if (!pseudoPart && !part.ignore?.includes("font-family") && (fontA || rebuild.fonts.length))
    values.push({
      property: `${part.name} Rendered Font`,
      reference: fontA ?? "not captured",
      rebuild: fontB,
      status: !fontA ? "Not Verified" : family(fontA) === family(fontB) ? "Match" : "Differs",
    });
  return values;
}

// A highlighter may split a line of code into a span per token or per colour. Neighbours on one line that share
// every text style read as one run, so only what shows is compared.
function joinRuns(marks: Mark[]) {
  const out: Mark[] = [];
  for (const mark of marks) {
    const last = out.at(-1);
    const gap = last && last.x !== null && mark.x !== null ? mark.x - last.x - last.width : Infinity;
    const joins =
      last?.kind === "text" &&
      mark.kind === "text" &&
      last.lines === 1 &&
      mark.lines === 1 &&
      last.y === mark.y &&
      gap > -0.5 &&
      gap <= parseFloat(mark.styles["font-size"]) * 0.62 &&
      Object.keys(mark.styles).every((name) => mark.styles[name] === last.styles[name]);
    if (!joins) {
      out.push(mark);
      continue;
    }
    out[out.length - 1] = { ...last, text: `${last.text}${gap > 1 ? " " : ""}${mark.text}`, width: Math.round((mark.x! + mark.width - last.x!) * 100) / 100 };
  }
  return out;
}

// A single vertical stripe painted by a gradient is a 1px box wherever the stripe falls, and the same stripe
// repeated down a list, like a tree's guide lines, is one longer box.
function joinStripes(marks: Mark[]) {
  const out: Mark[] = [];
  for (const mark of marks) {
    const [, from, colour, to] = mark.styles["background-image"]?.match(/^linear-gradient\(to right, rgba\(0, 0, 0, 0\) ([\d.]+)px, (rgba\([^)]+\)) \1px, \2 ([\d.]+)px, rgba\(0, 0, 0, 0\) \3px\)$/) ?? [];
    const line = colour && mark.x !== null ? { ...mark, x: mark.x + Number(from), width: Number(to) - Number(from), styles: { ...mark.styles, "background-image": "none", "background-color": colour } } : mark;
    const above = line.kind === "box" && line.width <= 2 ? out.find((o) => o.kind === "box" && o.x === line.x && o.width === line.width && o.y !== null && o.y + o.height === line.y && o.styles["background-color"] === line.styles["background-color"]) : undefined;
    if (above) above.height += line.height;
    else out.push(line === mark ? { ...mark } : line);
  }
  return out;
}

// A wrapper and the element filling it exactly are one box to look at: the wrapper's edge with the inner fill.
function joinBoxes(marks: Mark[]) {
  const out: Mark[] = [];
  for (const mark of marks) {
    const last = out.at(-1);
    const fills =
      last?.kind === "box" &&
      mark.kind === "box" &&
      last.x !== null &&
      (["x", "y", "width", "height"] as const).every((side) => last[side] === mark[side]) &&
      rgba(last.styles["background-color"])[3] === 0 &&
      shadowOf(mark.styles["box-shadow"]) === "none" &&
      (mark.over ?? "none") === "none" &&
      ["top", "right", "bottom", "left"].every((side) => hiddenBorder(mark.styles, side));
    if (fills) out[out.length - 1] = { ...last, styles: { ...last.styles, "background-color": mark.styles["background-color"] } };
    else out.push(mark);
  }
  return out;
}

// A field can be drawn as a fill on a layer set inside a bordered box that has no fill of its own, as Laravel Cloud's are.
// The two paint one box, so they read as one: the border's box, with the layer's fill and shadow.
function joinLayers(marks: Mark[]) {
  const out: Mark[] = [];
  const width = (mark: Mark, side: string) => (hiddenBorder(mark.styles, side) ? 0 : parseFloat(mark.styles[`border-${side}-width`] ?? "0"));
  const inside = (layer: Mark, frame: Mark) =>
    layer.x !== null &&
    layer.y !== null &&
    frame.x !== null &&
    frame.y !== null &&
    ["top", "right", "bottom", "left"].every((side) => hiddenBorder(layer.styles, side)) &&
    rgba(frame.styles["background-color"])[3] === 0 &&
    (frame.styles["background-image"] ?? "none") === "none" &&
    ["top", "right", "bottom", "left"].some((side) => width(frame, side) > 0) &&
    Math.abs(layer.x - (frame.x + width(frame, "left"))) < 0.5 &&
    Math.abs(layer.y - (frame.y + width(frame, "top"))) < 0.5 &&
    Math.abs(layer.width - (frame.width - width(frame, "left") - width(frame, "right"))) < 0.5 &&
    Math.abs(layer.height - (frame.height - width(frame, "top") - width(frame, "bottom"))) < 0.5;
  const join = (layer: Mark, frame: Mark): Mark => ({
    ...frame,
    styles: {
      ...frame.styles,
      "background-color": layer.styles["background-color"],
      "background-image": layer.styles["background-image"] ?? "none",
      "box-shadow": [shadowOf(layer.styles["box-shadow"]), shadowOf(frame.styles["box-shadow"])].filter((shadow) => shadow !== "none").join(", ") || "none",
    },
  });
  for (const mark of marks) {
    // A box that paints nothing, such as the bare input inside the frame, is dropped later anyway and would only part the two.
    if (mark.kind === "box" && !mark.layer && !shows(mark)) continue;
    const last = out.at(-1);
    if (last?.kind === "box" && mark.kind === "box" && inside(last, mark)) out[out.length - 1] = join(last, mark);
    else if (last?.kind === "box" && mark.kind === "box" && inside(mark, last)) out[out.length - 1] = join(mark, last);
    else out.push(mark);
  }
  return out;
}

const fits = (a?: Mark, b?: Mark) =>
  a?.kind === "box" && b?.kind === "box" && (["x", "y", "width", "height"] as const).every((side) => a[side] !== null && b[side] !== null && Math.abs(a[side]! - b[side]!) < 0.5);

// A pseudo-element over a whole box is drawn the same as a child that fills it, so it reads as a box of its own
// wherever the other side has one there.
function unfold(marks: Mark[], other?: Mark[]) {
  return marks.flatMap((mark) => {
    if (!mark.layer) return [mark];
    if (other && !other.some((theirs, i) => fits(theirs, mark) && fits(other[i + 1], mark))) return [mark];
    const { layer, over, ...own } = mark;
    return [{ ...own, over: "none" }, { ...own, over: "none", behind: own.styles["background-color"], styles: { ...layer, "box-shadow": over && over !== "none" ? over : "none" } }];
  });
}

// A box's ring may be its own shadow or that of a layer laid over it.
const ringOf = (shadow: string, { over }: Mark, reference: Mark) => shadowOf(reference.over === undefined || !over ? shadow : `${shadow}, ${over}`);

const reads = (mark: Mark) => mark.text?.replace(/\s+/g, "");

// How much of two icons' ink falls in the same place, once both are scaled to the same bounds.
function likeness(a: string, b: string) {
  let [shared, all] = [0, 0];
  for (let i = 0; i < a.length; i++) {
    shared += Math.min(Number(a[i]), Number(b[i]));
    all += Math.max(Number(a[i]), Number(b[i]));
  }
  return all ? shared / all : 1;
}

const markName = (mark: Mark, index: number) =>
  mark.kind === "text" ? `Text "${(mark.text ?? "").slice(0, 24)}"` : `${title(mark.kind)} ${index + 1} (${mark.tag})`;

// A radius of at least half the box draws a pill, whether it is written as 9999px or 50%.
const pill = (value: string, mark: Mark) => {
  const half = Math.min(mark.width, mark.height) / 2;
  const radius = value.endsWith("%") ? (parseFloat(value) / 100) * half * 2 : parseFloat(value);
  return half > 0 && radius >= half - 0.5;
};

// How far apart two marks are, used only to decide which replica mark stands for which reference mark.
function distance(a: Mark, b: Mark) {
  const placed = a.x !== null && b.x !== null && a.y !== null && b.y !== null;
  const offset = placed ? Math.abs(a.x! - b.x!) + Math.abs(a.y! - b.y!) : 0;
  const text = a.kind === "text" && reads(a) !== reads(b) ? 1000 : 0;
  return offset + Math.abs(a.width - b.width) + Math.abs(a.height - b.height) + text;
}

// Every text run, icon and painted box inside the part, paired by kind and nearest position, so the
// DOM nesting can differ freely while anything that shows on screen is compared value by value.
// What a box's fill looks like once the surface under it shows through.
const seen = (fill: string, { behind }: Mark) => (rgba(fill)[3] === 0 && behind ? behind : fill);

// A see-through fill over a solid surface of the same colour changes nothing.
const tints = ({ styles, behind }: Mark) => {
  const fill = rgba(styles["background-color"]);
  const under = rgba(behind);
  // A clear fill tints nothing when no channel of what lies under it moves by half a step.
  return fill[3] > 0 && !(fill[3] < 1 && under[3] === 1 && fill.slice(0, 3).every((value, i) => Math.abs(value - under[i]) * fill[3] < 0.5));
};

// A shadow of no size, such as the ring a focused field resets, paints nothing. Neither does a box faded out completely.
const shows = (mark: Mark) =>
  mark.kind !== "box" ||
  (Number(mark.styles.opacity ?? 1) > 0 &&
    (tints(mark) ||
      (mark.styles["background-image"] ?? "none") !== "none" ||
      shadowOf(`${mark.styles["box-shadow"]}, ${mark.over ?? "none"}`) !== "none" ||
      (!!mark.styles["outline-style"] && !hiddenOutline(mark.styles)) ||
      !["top", "right", "bottom", "left"].every((side) => hiddenBorder(mark.styles, side))));

function compareMarks(part: Part, reference: Mark[], rebuild: Mark[]): Value[] {
  const values: Value[] = [];
  const remaining = [...rebuild];
  const counts: Record<string, number> = {};
  const px = (n: number | null) => (n === null ? "" : `${n}px`);
  for (const a of reference) {
    const index = counts[a.kind] ?? 0;
    counts[a.kind] = index + 1;
    const label = `${part.name} › ${markName(a, index)}`;
    let best = -1;
    for (let i = 0; i < remaining.length; i++)
      if (remaining[i].kind === a.kind && (best === -1 || distance(a, remaining[i]) < distance(a, remaining[best]))) best = i;
    if (best === -1) {
      values.push({ property: label, reference: "present", rebuild: "absent", status: "Differs" });
      continue;
    }
    const b = remaining.splice(best, 1)[0];
    // Both sides are measured in the same browser, so a quarter of a pixel is plenty.
    const row = (property: string, x: string, y: string, compare = property) =>
      values.push({ property: `${label} ${property}`, reference: x, rebuild: y, status: same(compare, x, y, /^(x|y|width|height)$/.test(compare) ? -0.25 : 0) ? "Match" : "Differs" });
    const sameText = a.kind !== "text" || reads(a) === reads(b);
    if (!sameText) values.push({ property: `${label} Text`, reference: a.text ?? "", rebuild: b.text ?? "", status: "Differs" });
    if (a.x !== null && b.x !== null) row("X", px(a.x), px(b.x), "x");
    if (a.y !== null && b.y !== null) row("Y", px(a.y), px(b.y), "y");
    if (sameText) row("Width", px(a.width), px(b.width), "width");
    row("Height", px(a.height), px(b.height), "height");
    if (a.shape && b.shape) {
      const alike = likeness(a.shape, b.shape);
      values.push({ property: `${label} Shape`, reference: "100% alike", rebuild: `${Math.round(alike * 100)}% alike`, status: alike >= 0.8 ? "Match" : "Differs" });
    }
    if (a.kind === "text" && sameText && a.lines !== b.lines)
      values.push({ property: `${label} Lines`, reference: String(a.lines), rebuild: String(b.lines), status: "Differs" });
    for (const property of Object.keys(a.styles)) {
      const x = a.styles[property] ?? "";
      const y = b.styles[property] ?? "";
      if (property === "background-color" && a.kind === "box" && !same(property, x, y) && same(property, seen(x, a), seen(y, b))) continue;
      // Older captures don't record the layer, so only its own shadow is there to compare.
      if (property === "box-shadow") row(title(property), ringOf(x, a, a), ringOf(y, b, a), property);
      // One line of text sits where its Y says, whatever its line box was.
      else if (property === "line-height" && a.lines === 1 && b.lines === 1 && a.y !== null && b.y !== null) continue;
      else if (property === "font-variant-numeric" && !/\d/.test(a.text ?? "")) continue;
      else if (irrelevant(property, a.styles, b.styles)) continue;
      else if (/radius$/.test(property) && pill(x, a) && pill(y, b)) continue;
      else row(title(property), x, y, property);
    }
  }
  for (const b of remaining) {
    const index = counts[b.kind] ?? 0;
    counts[b.kind] = index + 1;
    values.push({ property: `${part.name} › ${markName(b, index)}`, reference: "absent", rebuild: "present", status: "Differs" });
  }
  return values;
}

const describe = (animation: Animation) => `${animation.property} ${animation.duration}ms ${animation.easing}`;

// Two recordings never land on the same frames, so each of the app's frames only has to be a value the replica passes
// through within one frame of that moment. Where the two start is found first: a click reaches each side at its own time.
const FRAME = 17;
export function compareFrames(a: Frame[], b: Frame[]): { off: number; at: number; start: number } {
  const reach = [0, 0.04, 0.0012];
  const at = (t: number, key: 1 | 2) => {
    const next = b.findIndex(([time]) => time > t);
    if (next === 0) return b[0][key];
    if (next === -1) return (b.at(-1) as Frame)[key];
    const [from, to] = [b[next - 1], b[next]];
    return from[key] + ((to[key] - from[key]) * (t - from[0])) / (to[0] - from[0]);
  };
  const passes = (t: number, key: 1 | 2): [number, number] => {
    const values = [at(t - FRAME, key), at(t + FRAME, key), ...b.filter(([time]) => Math.abs(time - t) <= FRAME).map((frame) => frame[key])];
    return [Math.min(...values), Math.max(...values)];
  };
  let best = { off: Infinity, at: 0, start: 0 };
  for (let start = -FRAME; start <= FRAME; start += 2) {
    let worst = { off: 0, at: 0, start };
    for (const frame of a)
      for (const key of [1, 2] as const) {
        const [low, high] = passes(frame[0] + start, key);
        const off = Math.max(low - frame[key], frame[key] - high, 0) / reach[key];
        if (off > worst.off) worst = { off, at: frame[0], start };
      }
    if (worst.off < best.off) best = worst;
  }
  return best;
}

function compareRecorded(captured: Animation[], rebuilt: Animation[]): Value[] {
  return captured.flatMap((a) => {
    const label = `Motion ${a.property}`;
    const b = rebuilt.find(({ property }) => property === a.property);
    if (!a.frames?.length) return [];
    if (!b?.frames || b.frames.length < 2) return [{ property: label, reference: `${a.duration}ms`, rebuild: "not animated", status: "Differs" as const }];
    const { off, at } = compareFrames(a.frames, b.frames);
    const value = (frame: Frame) => `opacity ${frame[1]}, scale ${frame[2]}`;
    const last = a.frames.at(-1) as Frame;
    const ends = (x: Frame, y: Frame) => Math.abs(x[1] - y[1]) <= 0.03 && Math.abs(x[2] - y[2]) <= 0.0012;
    return [
      { property: `${label} To`, reference: value(last), rebuild: value(b.frames.at(-1) as Frame), status: ends(last, b.frames.at(-1) as Frame) ? ("Match" as const) : ("Differs" as const) },
      { property: `${label} Curve`, reference: `${a.frames.length} frames, ${a.duration}ms`, rebuild: off <= 1 ? `${b.duration}ms, the same at every frame` : `${b.duration}ms, ${off.toFixed(1)}x the allowed gap at ${Math.round(at)}ms`, status: off <= 1 ? ("Match" as const) : ("Differs" as const) },
    ];
  });
}

function compareMotion(captured: Animation[] = [], recorded: Animation[] = [], ignore: string[] = []): Value[] {
  const values: Value[] = [];
  if (captured.some(({ frames }) => frames)) return compareRecorded(captured, recorded);
  if (captured.length === 0)
    return [{ property: "Motion", reference: "not captured", rebuild: recorded.length ? `${recorded.length} animated` : "not animated", status: "Not Verified" }];
  const exact = new Set(captured.filter((animation) => animation.easing !== "sampled").map((animation) => animation.property));
  const covered = ({ property, easing }: Animation) =>
    easing === "sampled" && (property === "opacity (sampled)" ? exact.has("opacity") : ["transform", "scale", "translate"].some((p) => exact.has(p)));
  const kept = (animation: Animation) => !covered(animation) && !ignore.some((prefix) => describe(animation).startsWith(prefix));
  const reference = captured.filter(kept);
  const rebuild = recorded.filter(kept);
  const sampledOnly = reference.every((animation) => animation.easing === "sampled");
  const remaining = sampledOnly ? rebuild.filter((animation) => animation.easing === "sampled") : [...rebuild];
  const matches = (a: Animation, b: Animation) =>
    a.property === b.property &&
    same("duration", `${a.duration}ms`, `${b.duration}ms`, a.easing === "sampled" ? 34 : 0) &&
    (a.easing === "sampled" || same("easing", a.easing, b.easing));
  const unresolved = (value: string) => value.includes("var(");
  for (const a of reference) {
    const index =
      [
        remaining.findIndex((b) => matches(a, b) && same(a.property, a.from, b.from) && same(a.property, a.to, b.to)),
        remaining.findIndex((b) => matches(a, b)),
        remaining.findIndex((b) => b.property === a.property),
      ].find((i) => i !== -1) ?? -1;
    const b = index === -1 ? undefined : remaining.splice(index, 1)[0];
    const label = `Motion ${title(a.property)}`;
    if (!b) {
      values.push({ property: label, reference: `${a.duration}ms ${a.easing}`, rebuild: "not animated", status: "Differs" });
      continue;
    }
    const sampled = a.easing === "sampled";
    const slack = sampled ? 34 : 0;
    values.push({
      property: `${label} Duration`,
      reference: `${a.duration}ms`,
      rebuild: `${b.duration}ms`,
      status: same("duration", `${a.duration}ms`, `${b.duration}ms`, slack) ? "Match" : "Differs",
    });
    if (!sampled) {
      values.push({ property: `${label} Delay`, reference: `${a.delay}ms`, rebuild: `${b.delay}ms`, status: a.delay === b.delay ? "Match" : "Differs" });
      values.push({ property: `${label} Easing`, reference: a.easing, rebuild: b.easing, status: same("easing", a.easing, b.easing) ? "Match" : "Differs" });
    }
    for (const [edge, x, y] of [["From", a.from, b.from], ["To", a.to, b.to]] as const)
      values.push({
        property: `${label} ${edge}`,
        reference: x,
        rebuild: y,
        status: unresolved(x) || unresolved(y) ? "Not Verified" : same(a.property, x, y) ? "Match" : "Differs",
      });
  }
  for (const b of remaining)
    values.push({ property: `Motion ${title(b.property)}`, reference: "not animated", rebuild: `${b.duration}ms ${b.easing}`, status: "Differs" });
  return values;
}

export function compare(target: Target, reference: Capture, rebuild: Capture): Value[] {
  const values = target.parts.flatMap((part) => compareFingerprint(part, reference.parts[part.name] ?? null, rebuild.parts[part.name] ?? null, target));
  if (target.motion) values.push(...compareMotion(reference.motion, rebuild.motion, target.motion.ignore));
  if (!target.foreignFont) return values;
  // Letters of another font are never as wide or as tall. What the text says and its size, weight and colour still have to match.
  const boxes = new Set(target.parts.flatMap(({ name }) => [`${name} Width`, `${name} Height`]));
  const roomy = (property: string) => boxes.has(property) || / › Text ".*" (X|Y|Width|Height|Lines)$/.test(property);
  return values.map((value) => (value.status === "Differs" && roomy(value.property) ? { ...value, status: "Not Verified" } : value));
}

// Values only cover the properties the probe reads, so the two pictures are the alarm for the ones it doesn't.
// A pixel counts when nothing like it lies within a CSS pixel on the other side, and only solid patches of
// those are reported: antialiasing leaves thin edges, a missing fade or a wrong fill leaves an area.
export function patches(a: PNG, b: PNG) {
  const reach = 2;
  const block = 4;
  const width = Math.min(a.width, b.width);
  const height = Math.min(a.height, b.height);
  const unlike = (from: PNG, to: PNG, x: number, y: number) => {
    const i = (y * from.width + x) * 4;
    for (let v = Math.max(0, y - reach); v <= Math.min(to.height - 1, y + reach); v++)
      for (let u = Math.max(0, x - reach); u <= Math.min(to.width - 1, x + reach); u++) {
        const j = (v * to.width + u) * 4;
        if ([0, 1, 2].every((c) => Math.abs(from.data[i + c] - to.data[j + c]) < 8)) return false;
      }
    return true;
  };
  const found: { x: number; y: number }[] = [];
  for (let y = 0; y + block <= height; y += block)
    for (let x = 0; x + block <= width; x += block) {
      let count = 0;
      for (let v = y; v < y + block; v++) for (let u = x; u < x + block; u++) if (unlike(a, b, u, v) || unlike(b, a, u, v)) count++;
      if (count >= block * block * 0.75) found.push({ x, y });
    }
  if (found.length < 2) return undefined;
  const at = (axis: "x" | "y", pick: (...values: number[]) => number) => pick(...found.map((patch) => patch[axis])) / 2;
  return { count: found.length, from: [at("x", Math.min), at("y", Math.min)], to: [at("x", Math.max) + block / 2, at("y", Math.max) + block / 2] };
}

export function pixels(referencePng: string, rebuildPng: string) {
  if (!existsSync(referencePng) || !existsSync(rebuildPng)) return undefined;
  const a = PNG.sync.read(readFileSync(referencePng));
  const b = PNG.sync.read(readFileSync(rebuildPng));
  const width = Math.min(a.width, b.width);
  const height = Math.min(a.height, b.height);
  const crop = (png: PNG) => {
    const out = new PNG({ width, height });
    PNG.bitblt(png, out, 0, 0, width, height, 0, 0);
    return out.data;
  };
  const changed = pixelmatch(crop(a), crop(b), null, width, height, { threshold: 0.1 });
  return { ratio: Math.round((changed / (width * height)) * 10000) / 10000, size: `${a.width}x${a.height} vs ${b.width}x${b.height}`, patches: patches(a, b) };
}

const comparePage = path.resolve(import.meta.dirname, "../compare.html");

export type CompareState = { name: string; reference: string; rebuild: string };

export function writeCompare(
  dir: string,
  meta: { title: string; source: string; platform: string; file: string },
  states: CompareState[],
  results: Result[],
) {
  mkdirSync(path.join(dir, "img"), { recursive: true });
  copyFileSync(comparePage, path.join(dir, "index.html"));
  const images = states.map((state) => {
    const copy = (file: string, suffix: string) => {
      if (!existsSync(file)) return "";
      const name = `img/${title(state.name).replace(/\s+/g, "-").toLowerCase()}-${suffix}.png`;
      copyFileSync(file, path.join(dir, name));
      return name;
    };
    return { name: state.name, reference: copy(state.reference, "reference"), rebuild: copy(state.rebuild, "rebuild") };
  });
  const values = results.flatMap((result) =>
    result.values.map((value) => ({ ...value, property: `${title(result.state)} ${title(result.theme)} ${value.property}` })),
  );
  const differences = values
    .filter((value) => value.status === "Differs")
    .map((value) => `${value.property} is ${value.rebuild}, the reference reads ${value.reference}.`);
  const data = {
    title: meta.title,
    reference: { label: meta.source, source: meta.source, platform: meta.platform },
    rebuild: { label: "Replica", file: meta.file },
    scale: 2,
    states: images,
    values,
    differences,
  };
  writeFileSync(path.join(dir, "compare.js"), `window.compare = ${JSON.stringify(data, null, 2)};\n`);
}
