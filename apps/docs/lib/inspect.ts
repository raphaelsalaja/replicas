import { axes, manifests } from "./manifests";
import type { StyleId } from "./styles";
import { titleCase } from "./title-case";

export type Property = { label: string; css: string; value: string; token?: string; color?: boolean; measured?: boolean; pasted?: string };
export type Inspection = {
  name: string;
  properties: { label: string; value: string }[];
  sections: { title: string; items: Property[] }[];
};

const PART = '[class*="ui-"]';
const STATES = ["checked", "unchecked", "indeterminate", "selected", "pressed", "open", "disabled", "invalid", "required", "readonly", "loading"];

const partClass = (el: Element) => [...el.classList].find((name) => name.startsWith("ui-")) ?? "";

export const partName = (el: Element) =>
  titleCase(partClass(el).slice(3).replace(/([a-z])([A-Z])/g, "$1-$2")).replace(/\b(\w+) \1$/, "$1");

const contains = ({ left, top, right, bottom }: DOMRect, x: number, y: number) => x >= left && x < right && y >= top && y < bottom;

// A line is too thin to point at, so there is a little room on either side of one.
const near = ({ left, top, width, height }: DOMRect, x: number, y: number) =>
  Math.abs(x - left - width / 2) < Math.max(width / 2, 4) && Math.abs(y - top - height / 2) < Math.max(height / 2, 4);

// Every part of a component around an element, the component itself first.
export function partsAround(el: Element) {
  const parts: Element[] = [];
  for (let at: Element | null = el; at && !at.matches("[data-body]"); at = at.parentElement) {
    if (at.matches(PART) && at.getClientRects().length > 0) parts.unshift(at);
  }
  return parts;
}

// Frames are inert while they are inspected, so the browser can't say what is under the pointer.
function partsAt(frame: Element, x: number, y: number) {
  const body = frame.querySelector("[data-body]");
  const under = [...(body?.querySelectorAll(PART) ?? [])].filter((el) => {
    if (!near(el.getBoundingClientRect(), x, y) || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    for (let at = el.parentElement; at && at !== body; at = at.parentElement) {
      if (getComputedStyle(at).overflow !== "visible" && !contains(at.getBoundingClientRect(), x, y)) return false;
    }
    return true;
  });
  const deepest = under.at(-1);
  return deepest ? partsAround(deepest) : [];
}

// As in Figma, a click picks the whole component. Once something in it is picked, the next click goes one level further.
export function pickPart(frame: Element, x: number, y: number, picked?: Element, deep?: boolean) {
  const parts = partsAt(frame, x, y);
  if (deep || !picked) return deep ? parts.at(-1) : parts[0];
  const shared = parts.findLastIndex((part) => part.contains(picked));
  return parts[Math.min(shared + 1, parts.length - 1)];
}

type Sheet = CSSStyleDeclaration[];

// Every declaration in the style's own CSS that applies to an element, in the order it was written.
function declarations(el: Element): Sheet {
  const found: Sheet = [];
  // `:scope` means something else to `matches`, so it is swapped for what the rules are scoped to.
  const walk = (rules: CSSRuleList, parent?: string, scope = ":root") => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        const own = rule.selectorText.replaceAll(":scope", `:is(${scope})`);
        if (own.includes("::")) continue;
        const selector = !parent ? own : own.includes("&") ? own.replaceAll("&", `:is(${parent})`) : `:is(${parent}) ${own}`;
        if (el.matches(selector)) found.push(rule.style);
        walk(rule.cssRules, selector, scope);
      } else if (rule instanceof CSSMediaRule) {
        if (matchMedia(rule.conditionText).matches) walk(rule.cssRules, parent, scope);
      } else if (rule instanceof CSSScopeRule) {
        walk(rule.cssRules, parent, rule.start ?? scope);
      } else if (rule instanceof CSSGroupingRule) {
        walk(rule.cssRules, parent, scope);
      } else if ("style" in rule && parent && el.matches(parent)) {
        found.push(rule.style as CSSStyleDeclaration);
      }
    }
  };
  const style = el.closest<HTMLElement>("[data-style]")?.dataset.style;
  for (const sheet of document.styleSheets) if (sheet.href?.endsWith(`/styles/${style}.css`)) walk(sheet.cssRules);
  return found;
}

const SIDES = ["top", "right", "bottom", "left"];
const SHORTHANDS: Record<string, string[]> = {
  "background-color": ["background"],
  ...Object.fromEntries(SIDES.map((side) => [`border-${side}-color`, ["border-color", `border-${side}`, "border"]])),
  "border-top-left-radius": ["border-radius"],
  "padding-left": ["padding", "padding-inline"],
  "font-family": ["font"],
  "font-size": ["font"],
  "font-weight": ["font"],
  "line-height": ["font"],
  "column-gap": ["gap"],
};
const INHERITED = /^(color|font-|line-height|letter-spacing)/;

const variables = (value: string) => [...value.matchAll(/var\((--[\w-]+)/g)].map(([, name]) => name);

// The token a value came from. A component often passes one through a variable of its own, so those are followed back,
// and a token only counts if it gives the value the element really has.
function tokenFor(el: Element, property: string, probe: HTMLElement, read: (el: Element) => Sheet) {
  const wanted = getComputedStyle(el).getPropertyValue(property);
  const gives = (name: string) => {
    probe.style.setProperty(property, `var(${name})`);
    const same = getComputedStyle(probe).getPropertyValue(property) === wanted;
    probe.style.removeProperty(property);
    return same;
  };
  for (let at: Element | null = el; at && !at.matches("[data-body]"); at = INHERITED.test(property) ? at.parentElement : null) {
    const sheet = read(at);
    const values = (name: string) => sheet.map((style) => style.getPropertyValue(name)).filter(Boolean).reverse();
    const declared = [property, ...(SHORTHANDS[property] ?? [])].flatMap(values);
    if (!declared.length) continue;
    const seen = new Set<string>();
    const queue = declared.flatMap(variables);
    for (const name of queue) {
      if (seen.has(name)) continue;
      seen.add(name);
      const own = values(name);
      if (own.length) queue.push(...own.flatMap(variables));
      else if (gives(name)) return name.slice(2);
    }
    return undefined;
  }
}

// Enough to lose what the browser adds and nothing of an easing or an opacity.
const round = (value: string) => value.replace(/\d+\.\d+/g, (number) => String(Math.round(Number(number) * 10000) / 10000));
const clear = (value: string) => /^(transparent|rgba\(0, 0, 0, 0\))$/.test(value) || /\/ 0\)$/.test(value);

export function inspect(el: HTMLElement, style: StyleId): Inspection {
  const css = getComputedStyle(el);
  const cache = new Map<Element, Sheet>();
  const read = (at: Element) => {
    const sheet = cache.get(at) ?? declarations(at);
    cache.set(at, sheet);
    return sheet;
  };
  const probe = document.createElement("i");
  probe.style.cssText = "position:absolute;visibility:hidden;transition:none";
  el.closest("[data-style]")?.append(probe);

  // `from` is the longhand to trace when `name` is a shorthand.
  const item = (label: string, name: string, from = name, color = false): Property => {
    const value = css.getPropertyValue(name);
    return { label, css: name, value: color ? value : round(value), token: tokenFor(el, from, probe, read), color };
  };
  const when = (test: unknown, ...items: (() => Property)[]) => (test ? items.map((make) => make()) : []);

  const text = Boolean(el.textContent?.trim()) || el.matches("input, textarea");
  const icon = Boolean(el.querySelector("svg")) || el.matches("svg");
  // A border can be on one side only.
  const side = SIDES.find((name) => Number.parseFloat(css.getPropertyValue(`border-${name}-width`)) > 0);
  const line = side && css.getPropertyValue(`border-${side}-style`);
  const lineColor = `border-${side}-color`;
  const unseen = Boolean(side) && clear(css.getPropertyValue(lineColor));
  const flows = /flex|grid/.test(css.display);
  // Some styles stack shadows and leave the unused ones in, with no colour and no size.
  const shadow = split(css.boxShadow).filter((layer) => layer !== "none" && !layer.startsWith("rgba(0, 0, 0, 0) ")).join(", ");
  const moves = css.transitionDuration.split(", ").some((time) => Number.parseFloat(time) > 0);
  const world = el.closest<HTMLElement>("[data-world]");
  const zoom = world ? world.getBoundingClientRect().width / world.offsetWidth : 1;
  const box = el.getBoundingClientRect();
  // Many parts are as big as what is in them, which is worth seeing but not worth pasting.
  const size = (label: string, name: "width" | "height"): Property => ({
    label,
    css: name,
    value: `${Math.round((box[name] / zoom) * 10) / 10}px`,
    measured: !read(el).some((declared) => declared.getPropertyValue(name)),
  });

  const sections = [
    {
      title: "Layout",
      items: [
        size("Width", "width"),
        size("Height", "height"),
        ...when(css.padding !== "0px", () => item("Padding", "padding", "padding-left")),
        ...when(css.margin !== "0px", () => item("Margin", "margin")),
        ...when(flows && css.gap !== "normal", () => item("Gap", "gap", "column-gap")),
        ...when(css.borderRadius !== "0px", () => item("Radius", "border-radius", "border-top-left-radius")),
      ],
    },
    {
      title: "Colors",
      items: [
        ...when(text || icon, () => item(text ? "Text" : "Icon", "color", "color", true)),
        ...when(!clear(css.backgroundColor), () => item("Background", "background-color", "background-color", true)),
        ...when(side && !unseen, () => ({ ...item("Border", lineColor, lineColor, true), css: "border-color", pasted: css.borderColor })),
      ],
    },
    {
      title: "Typography",
      items: when(
        text,
        () => item("Font", "font-family"),
        () => item("Size", "font-size"),
        () => item("Weight", "font-weight"),
        () => item("Line Height", "line-height"),
        ...(css.letterSpacing === "normal" ? [] : [() => item("Tracking", "letter-spacing")]),
      ),
    },
    {
      title: "Effects",
      items: [
        ...when(side, () => ({ label: "Border", css: "border-width", value: `${round(css.borderWidth)} ${line}${unseen ? " transparent" : ""}` })),
        ...when(css.backgroundImage !== "none", () => item("Gradient", "background-image")),
        ...when(shadow, () => ({ ...item("Shadow", "box-shadow"), value: round(shadow) })),
        ...when(css.opacity !== "1", () => item("Opacity", "opacity")),
        ...when(moves, () => item("Transition", "transition")),
      ],
    },
  ].filter(({ items }) => items.length > 0);
  probe.remove();

  const own = partClass(el).slice(3);
  const slug = Object.keys(manifests[style])
    .filter((key) => own === key || own.startsWith(`${key}-`))
    .sort((a, b) => b.length - a.length)[0];
  const states = STATES.filter((state) => el.hasAttribute(`data-${state}`) || (state === "disabled" && el.matches(":disabled")));
  const properties = [
    ...(slug ? axes(style, slug) : []).flatMap(({ prop, values }) => {
      const value = el.getAttribute(`data-${prop}`);
      return value && values.includes(value) ? [{ label: titleCase(prop), value: titleCase(value) }] : [];
    }),
    ...(states.length ? [{ label: "State", value: states.map(titleCase).join(", ") }] : []),
  ];

  return { name: partName(el), properties, sections };
}

// At the commas between items, not the ones inside a colour or an easing.
function split(value: string) {
  const items = [""];
  let depth = 0;
  for (const char of value) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (char === "," && depth === 0) items.push("");
    else items[items.length - 1] += char;
  }
  return items.map((item) => item.trim());
}

// Browsers spell values out in full. This is how someone would write the same thing.
function tidy(css: string, value: string) {
  const short = value
    .replace(/rgb\((\d+), (\d+), (\d+)\)/g, (_, ...parts: string[]) =>
      `#${parts.slice(0, 3).map((part) => Number(part).toString(16).padStart(2, "0")).join("")}`,
    )
    .replace(/rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/g, "rgb($1 $2 $3 / $4)")
    .replace(/(?<![\w.-])0px/g, "0")
    .replace('"system-ui"', "system-ui");
  const items = split(short);
  return items.length > 1 && css !== "font-family" ? `\n  ${items.join(",\n  ")}` : ` ${short}`;
}

// What the panel shows, as CSS to paste.
export const toCss = ({ sections }: Inspection) =>
  sections
    .flatMap(({ items }) => items.filter(({ measured }) => !measured))
    .map(({ css, value, token, pasted = value }) => {
      const border = css === "border-width" && value.match(/^(.+?) ([a-z]+)( transparent)?$/);
      if (border) {
        const color = border[3] ? "\nborder-color: transparent;" : "";
        return `border-width:${tidy(css, border[1])};\nborder-style: ${border[2]};${color}`;
      }
      return `${css}:${tidy(css, pasted)};${token ? ` /* ${token} */` : ""}`;
    })
    .join("\n");
