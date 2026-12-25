// Every function here runs inside the page, so each one must be self-contained.

export const PROPERTIES = [
  "width",
  "height",
  "min-height",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "row-gap",
  "column-gap",
  "border-top-width",
  "border-right-width",
  "border-bottom-width",
  "border-left-width",
  "border-top-style",
  "border-right-style",
  "border-bottom-style",
  "border-left-style",
  "border-top-color",
  "border-right-color",
  "border-bottom-color",
  "border-left-color",
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-right-radius",
  "border-bottom-left-radius",
  "corner-shape",
  "outline-width",
  "outline-style",
  "outline-color",
  "outline-offset",
  "box-shadow",
  "background-color",
  "background-image",
  "background-clip",
  "mix-blend-mode",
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
  "opacity",
  "transform",
  "filter",
  "backdrop-filter",
  "transition-property",
  "transition-duration",
  "transition-timing-function",
  "transition-delay",
];

export const PSEUDO_PROPERTIES = ["content", "position", "top", "right", "bottom", "left", ...PROPERTIES];

type ProbeArgs = { properties: string[]; pseudoProperties: string[]; pseudoElement?: string };

export function probe(el: Element, { properties, pseudoProperties, pseudoElement }: ProbeArgs) {
  const sample = document.createElement("i");
  sample.style.cssText = "position:fixed;visibility:hidden;pointer-events:none";
  document.documentElement.append(sample);
  const toRgba = (color: string) => {
    sample.style.color = "";
    sample.style.color = `color-mix(in srgb, ${color} 100%, transparent)`;
    const out = getComputedStyle(sample).color;
    const srgb = out.match(/color\(srgb ([-\d.e]+) ([-\d.e]+) ([-\d.e]+)(?: \/ ([\d.e]+))?\)/);
    if (srgb) {
      const [r, g, b] = srgb.slice(1, 4).map((v) => Math.round(Number(v) * 255));
      const a = srgb[4] === undefined ? 1 : Number(srgb[4]);
      return a === 0 ? "rgba(0, 0, 0, 0)" : `rgba(${r}, ${g}, ${b}, ${Math.round(a * 1000) / 1000})`;
    }
    const rgb = out.match(/rgba?\(([\d.]+),? ([\d.]+),? ([\d.]+)(?:,? \/? ?([\d.]+))?\)/);
    if (!rgb) return color;
    const a = rgb[4] === undefined ? 1 : Number(rgb[4]);
    return a === 0 ? "rgba(0, 0, 0, 0)" : `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${a})`;
  };
  const normalize = (value: string) =>
    value.replace(/\b(?:rgba?|hsla?|hwb|lch|oklch|lab|oklab|color)\([^()]*\)/g, (color) => toRgba(color));
  const read = (style: CSSStyleDeclaration, names: string[]) =>
    Object.fromEntries(names.map((name) => [name, normalize(style.getPropertyValue(name))]));

  if (pseudoElement) {
    const style = getComputedStyle(el, pseudoElement);
    const styles = read(style, properties);
    sample.remove();
    return { box: { width: parseFloat(style.width) || 0, height: parseFloat(style.height) || 0 }, styles, pseudo: {} };
  }

  const pseudo: Record<string, Record<string, string>> = {};
  for (const name of ["::before", "::after", "::placeholder"]) {
    if (name === "::placeholder" && !el.matches("input, textarea")) continue;
    const style = getComputedStyle(el, name);
    if (name !== "::placeholder" && (style.content === "none" || style.content === "normal")) continue;
    // A hidden layer outside the flow neither shows nor takes up room. One in the flow may be holding a width open.
    if (style.visibility === "hidden" && /^(absolute|fixed)$/.test(style.position)) continue;
    pseudo[name] = read(style, pseudoProperties);
    if (style.visibility === "hidden") pseudo[name].visibility = "hidden";
  }

  for (const marked of document.querySelectorAll("[data-fidelity-text]")) marked.removeAttribute("data-fidelity-text");
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    // Words kept for another screen size have no box here, so Chrome reports no font for them.
    const drawn = document.createRange();
    drawn.selectNodeContents(node);
    if (node.textContent?.trim() && node.parentElement && drawn.getClientRects().length) {
      // Chrome reports fonts per box, and an element with display: contents has none.
      let holder = node.parentElement;
      while (holder !== el && holder.parentElement && getComputedStyle(holder).display === "contents") holder = holder.parentElement;
      holder.setAttribute("data-fidelity-text", "");
      break;
    }
  }
  // A field's words aren't in the page's text, so a wrapper around one borrows the field itself.
  if (!el.querySelector("[data-fidelity-text]") && !el.matches("input, textarea, [data-fidelity-text]"))
    el.querySelector("input:not([type=checkbox], [type=radio], [type=range], [type=hidden], [type=file]), textarea")?.setAttribute("data-fidelity-text", "");

  const ownText = [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
  const laidOut = [...el.childNodes].filter((node) => {
    if (node.nodeType === Node.TEXT_NODE) return !!node.textContent?.trim();
    if (!(node instanceof Element)) return false;
    const style = getComputedStyle(node);
    return style.display !== "none" && style.position !== "absolute" && style.position !== "fixed";
  }).length;

  const rect = el.getBoundingClientRect();
  const styles = read(getComputedStyle(el), properties);
  sample.remove();
  return {
    box: { width: Math.round(rect.width * 100) / 100, height: Math.round(rect.height * 100) / 100 },
    styles,
    pseudo,
    layout: { children: laidOut, text: ownText },
  };
}

export function settle(el: Element) {
  return new Promise<void>((resolve) => {
    const started = performance.now();
    const check = () => {
      const running = el
        .getAnimations({ subtree: true })
        .filter((a) => a.playState === "running" && a.effect?.getComputedTiming().endTime !== Infinity);
      if (running.length === 0 || performance.now() - started > 3000) resolve();
      else requestAnimationFrame(check);
    };
    check();
  });
}

// React leaves keys of its own on every element it has taken over. What it was handed as raw HTML, such as highlighted
// code, never gets any, so there the element that holds it has to be taken over instead. React can also drop a component the
// server drew and draw it again a third of a second later, which leaves an empty stage until then.
export function hydrated() {
  if (!document.querySelector(".demo-stage") || document.querySelector(".demo-stage:empty")) return false;
  const props = (el: Element) => Object.entries(el).find(([key]) => key.startsWith("__reactProps$"))?.[1];
  const taken = (el: Element) => {
    if (props(el)) return true;
    let owner = el.parentElement;
    while (owner && !props(owner)) owner = owner.parentElement;
    return !!owner && !!props(owner).dangerouslySetInnerHTML;
  };
  const all = [...document.querySelectorAll(".fixture, .fixture *")];
  return all.length > 0 && all.every(taken);
}

// Resolves once nothing has changed or moved for a tenth of a second, or after `limit`. What loops forever doesn't count.
export function still(limit: number) {
  return new Promise<void>((resolve) => {
    const started = performance.now();
    let since = started;
    const observer = new MutationObserver(() => {
      since = performance.now();
    });
    observer.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
    const check = () => {
      const now = performance.now();
      const moving = document.getAnimations().some((a) => a.playState === "running" && a.effect?.getComputedTiming().endTime !== Infinity);
      if (moving) since = now;
      if (now - since < 100 && now - started < limit) return void requestAnimationFrame(check);
      observer.disconnect();
      resolve();
    };
    requestAnimationFrame(check);
  });
}

// Icons kept in a sprite file can't be read through <use>, so their shapes are brought into the page first.
export async function inlineSprites() {
  const uses = [...document.querySelectorAll<SVGUseElement>("svg use")].flatMap((use) => {
    const [file, id] = (use.getAttribute("href") ?? use.getAttribute("xlink:href") ?? "").split("#");
    return file && id ? [{ use, file, id }] : [];
  });
  const files = new Map<string, Promise<Document | undefined>>();
  for (const { file } of uses) {
    if (files.has(file)) continue;
    const read = async () => new DOMParser().parseFromString(await (await fetch(file)).text(), "image/svg+xml");
    files.set(file, read().catch(() => undefined));
  }
  for (const { use, file, id } of uses) {
    const symbol = (await files.get(file))?.getElementById(id);
    if (!symbol) continue;
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    for (const { name, value } of [...use.attributes, ...symbol.attributes]) if (!["href", "xlink:href", "id", "viewBox"].includes(name)) group.setAttribute(name, value);
    group.append(...[...symbol.childNodes].map((node) => document.importNode(node, true)));
    const svg = use.ownerSVGElement;
    const view = symbol.getAttribute("viewBox");
    if (view && svg && !svg.hasAttribute("viewBox")) svg.setAttribute("viewBox", view);
    use.replaceWith(group);
  }
}

// Every frame of one element's opacity and scale, as fidelity/save.js records the live app. Each is timed by the clock the
// browser animates to, which stands still while a frame is drawn and can be slowed down.
export function startFrames(selector: string) {
  type Frames = { on: boolean; frames: [number, number, number][]; ticks: number[] };
  const recorder: Frames = { on: true, frames: [], ticks: [] };
  (window as unknown as { __fidelityFrames: Frames }).__fidelityFrames = recorder;
  const now = () => Number(document.timeline.currentTime);
  const start = now();
  const tick = () => {
    recorder.ticks.push(now() - start);
    const el = document.querySelector(selector);
    // One kept in the page but not drawn, such as a closed tooltip, has nothing to show.
    if (el?.checkVisibility({ visibilityProperty: true })) {
      const { opacity, scale, transform } = getComputedStyle(el);
      const own = scale === "none" ? 1 : parseFloat(scale);
      recorder.frames.push([now() - start, Number(opacity), new DOMMatrix(transform === "none" ? undefined : transform).a * own]);
    }
    if (recorder.on) requestAnimationFrame(tick);
  };
  tick();
}

// Timers set from here on run at this rate too, so one that takes a part away once it has faded still waits for the fade.
export function slowTimers(rate: number) {
  const own = window as unknown as { __fidelityTimeout?: typeof window.setTimeout };
  const timeout = (own.__fidelityTimeout ??= window.setTimeout.bind(window));
  window.setTimeout = (rate === 1 ? timeout : (handler: TimerHandler, delay = 0, ...rest: unknown[]) => timeout(handler, delay / rate, ...rest)) as typeof window.setTimeout;
}

export function gone(selector: string) {
  return !document.querySelector(selector)?.checkVisibility({ visibilityProperty: true });
}

// Whether the part has stopped moving, or has gone.
export function atRest(selector: string) {
  return !document.querySelector(selector)?.getAnimations().some(({ playState }) => playState === "running");
}

// The frames from the last still one before it moved to the first still one after, and the longest the browser went without drawing one.
export function stopFrames(): { frames: [number, number, number][]; stall: number } {
  const recorder = (window as unknown as { __fidelityFrames: { on: boolean; frames: [number, number, number][]; ticks: number[] } }).__fidelityFrames;
  recorder.on = false;
  const { frames, ticks } = recorder;
  const still = (a: number, b: number) => frames[a][1] === frames[b][1] && frames[a][2] === frames[b][2];
  let first = 0;
  let last = frames.length - 1;
  while (first < last && still(first, first + 1)) first++;
  while (last > first && still(last, last - 1)) last--;
  if (!frames.length) return { frames, stall: 0 };
  const [from, to] = [frames[first][0], frames[last][0] + 100];
  const stall = Math.max(0, ...ticks.map((t, i) => (i && t > from && ticks[i - 1] < to ? t - ticks[i - 1] : 0)));
  return {
    frames: frames.slice(first, last + 1).map(([t, opacity, scale]) => [Math.round((t - from) * 10) / 10, Math.round(opacity * 1e4) / 1e4, Math.round(scale * 1e5) / 1e5]),
    stall,
  };
}

export function startMotion(selector: string) {
  type Recorder = {
    on: boolean;
    seen: WeakSet<globalThis.Animation>;
    animations: globalThis.Animation[];
    samples: { t: number; opacity: string; scale: string }[];
    start: number;
  };
  const recorder: Recorder = { on: true, seen: new WeakSet(), animations: [], samples: [], start: performance.now() };
  (window as unknown as { __fidelityMotion: Recorder }).__fidelityMotion = recorder;
  const tick = () => {
    for (const animation of document.getAnimations()) {
      if (recorder.seen.has(animation)) continue;
      recorder.seen.add(animation);
      recorder.animations.push(animation);
    }
    const el = document.querySelector(selector);
    if (el) {
      const style = getComputedStyle(el);
      const matrix = new DOMMatrix(style.transform === "none" ? undefined : style.transform);
      const scale = matrix.a * (style.scale === "none" ? 1 : parseFloat(style.scale));
      recorder.samples.push({ t: performance.now() - recorder.start, opacity: style.opacity, scale: String(Math.round(scale * 10000) / 10000) });
    }
    if (recorder.on) requestAnimationFrame(tick);
  };
  tick();
}

export function stopMotion(selector: string) {
  type Recorder = {
    on: boolean;
    animations: globalThis.Animation[];
    samples: { t: number; opacity: string; scale: string }[];
  };
  const recorder = (window as unknown as { __fidelityMotion: Recorder }).__fidelityMotion;
  recorder.on = false;
  const out: { property: string; duration: number; delay: number; easing: string; from: string; to: string }[] = [];
  for (const animation of recorder.animations) {
    const effect = animation.effect as KeyframeEffect | null;
    const target = effect?.target as Element | null | undefined;
    if (!effect || !target) continue;
    if (!target.closest(selector) && !target.querySelector(selector)) continue;
    const timing = effect.getTiming();
    const keyframes = effect.getKeyframes();
    const transition = (animation as unknown as { transitionProperty?: string }).transitionProperty;
    const skip = new Set(["offset", "computedOffset", "easing", "composite"]);
    const properties = transition ? [transition] : Object.keys(keyframes[0] ?? {}).filter((key) => !skip.has(key));
    const easing = timing.easing && timing.easing !== "linear" ? timing.easing : String(keyframes[0]?.easing ?? "linear");
    for (const property of properties) {
      const camel = property.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
      out.push({
        property,
        duration: Number(timing.duration) || 0,
        delay: timing.delay ?? 0,
        easing,
        from: String(keyframes[0]?.[camel] ?? keyframes[0]?.[property] ?? ""),
        to: String(keyframes.at(-1)?.[camel] ?? keyframes.at(-1)?.[property] ?? ""),
      });
    }
  }
  for (const key of ["opacity", "scale"] as const) {
    const samples = recorder.samples;
    if (samples.length < 2) continue;
    let changed = -1;
    for (let i = 1; i < samples.length; i++) if (samples[i][key] !== samples[i - 1][key]) changed = i;
    if (changed === -1) continue;
    let first = 1;
    while (first < samples.length && samples[first][key] === samples[0][key]) first++;
    out.push({
      property: `${key} (sampled)`,
      duration: Math.round(samples[changed].t - samples[first - 1].t),
      delay: Math.round(samples[first - 1].t),
      easing: "sampled",
      from: samples[0][key],
      to: samples[samples.length - 1][key],
    });
  }
  return out.sort((a, b) => a.property.localeCompare(b.property));
}

// Everything a part paints, flattened so wrappers that paint nothing don't count: each text run,
// each icon (svg, img, or a pseudo-element drawn with an image or mask) and each box that has a
// fill, border or shadow, placed relative to the part's own top-left corner.
export function marks(el: Element) {
  const sample = document.createElement("i");
  sample.style.cssText = "position:fixed;visibility:hidden;pointer-events:none";
  document.documentElement.append(sample);
  const toRgba = (color: string) => {
    sample.style.color = "";
    sample.style.color = `color-mix(in srgb, ${color} 100%, transparent)`;
    const out = getComputedStyle(sample).color;
    const srgb = out.match(/color\(srgb ([-\d.e]+) ([-\d.e]+) ([-\d.e]+)(?: \/ ([\d.e]+))?\)/);
    if (srgb) {
      const [r, g, b] = srgb.slice(1, 4).map((v) => Math.round(Number(v) * 255));
      const a = srgb[4] === undefined ? 1 : Number(srgb[4]);
      return a === 0 ? "rgba(0, 0, 0, 0)" : `rgba(${r}, ${g}, ${b}, ${Math.round(a * 1000) / 1000})`;
    }
    const rgb = out.match(/rgba?\(([\d.]+),? ([\d.]+),? ([\d.]+)(?:,? \/? ?([\d.]+))?\)/);
    if (!rgb) return color;
    const a = rgb[4] === undefined ? 1 : Number(rgb[4]);
    return a === 0 ? "rgba(0, 0, 0, 0)" : `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${a})`;
  };
  const normalize = (value: string) =>
    value.replace(/\b(?:rgba?|hsla?|hwb|lch|oklch|lab|oklab|color)\([^()]*\)/g, (color) => toRgba(color));
  const pick = (style: CSSStyleDeclaration, names: string[]) =>
    Object.fromEntries(names.map((name) => [name, normalize(style.getPropertyValue(name))]));

  // A wrapper with display: contents has no box, so the line under its words is its parent's.
  const lined = (node: Element) => {
    let at = node;
    while (at !== el && at.parentElement && getComputedStyle(at).display === "contents" && getComputedStyle(at).textDecorationLine === "none") at = at.parentElement;
    return getComputedStyle(at).textDecorationLine;
  };

  const sides = ["top", "right", "bottom", "left"];
  const TEXT = ["color", "font-size", "font-weight", "font-style", "line-height", "letter-spacing", "text-transform", "text-decoration-line", "font-feature-settings", "font-variant-numeric"];
  const BOX = [
    "background-color",
    "background-image",
    "box-shadow",
    "opacity",
    "background-clip",
    "mix-blend-mode",
    ...sides.flatMap((side) => [`border-${side}-width`, `border-${side}-style`, `border-${side}-color`]),
    "border-top-left-radius",
    "border-top-right-radius",
    "border-bottom-right-radius",
    "border-bottom-left-radius",
  ];
  const ICON = ["color", "fill", "stroke", "stroke-width", "opacity", "background-color"];
  const alpha = (value: string) => Number(toRgba(value).match(/rgba\([\d.]+, [\d.]+, [\d.]+, ([\d.]+)\)/)?.[1] ?? 0);
  // Tailwind writes a run of transparent layers first, so any layer that shows counts.
  const shadowed = (style: CSSStyleDeclaration) =>
    style.boxShadow !== "none" && (style.boxShadow.match(/[a-z]+\([^()]*\)/g) ?? []).some((color) => alpha(color) > 0);
  const paints = (style: CSSStyleDeclaration) =>
    alpha(style.backgroundColor) > 0 ||
    style.backgroundImage !== "none" ||
    shadowed(style) ||
    // With separate borders, only a table's cells draw theirs.
    (!(style.borderCollapse === "separate" && /^table-(row|row-group|header-group|footer-group)$/.test(style.display)) &&
      sides.some(
        (side) =>
          parseFloat(style.getPropertyValue(`border-${side}-width`)) > 0 &&
          style.getPropertyValue(`border-${side}-style`) !== "none" &&
          alpha(style.getPropertyValue(`border-${side}-color`)) > 0,
      ));

  const origin = el.getBoundingClientRect();
  const round = (n: number) => Math.round(n * 100) / 100;
  const place = (rect: DOMRect) => ({
    x: round(rect.left - origin.left),
    y: round(rect.top - origin.top),
    width: round(rect.width),
    height: round(rect.height),
  });
  // An element with display: contents has no box of its own, but what it holds still shows.
  const visible = (node: Element) =>
    getComputedStyle(node).display === "contents" || node.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  // Anything clipped to a pixel for screen readers (sr-only, visually hidden) paints nothing.
  const hidden = (node: Element) => {
    for (let at: Element | null = node; at && at !== el.parentElement; at = at.parentElement) {
      const style = getComputedStyle(at);
      const rect = at.getBoundingClientRect();
      if (style.clip === "rect(0px, 0px, 0px, 0px)" || /inset\(50%\)/.test(style.clipPath)) return true;
      if ((rect.width <= 1 || rect.height <= 1) && style.overflow !== "visible") return true;
    }
    return false;
  };
  // A parent's opacity fades everything inside it, and a child's own style doesn't say so.
  const dimmed = (host?: Element | null) => {
    let opacity = 1;
    for (let at = host; at && at !== el; at = at.parentElement) opacity *= Number(getComputedStyle(at).opacity);
    return opacity;
  };
  type Mark = {
    kind: "text" | "icon" | "box";
    tag: string;
    text?: string;
    lines?: number;
    x: number | null;
    y: number | null;
    width: number;
    height: number;
    styles: Record<string, string>;
    art?: { svg: string; matrix?: number[]; mask?: { size: string; position: string; quad?: number[]; width?: number; height?: number }; coloured?: boolean };
    pseudo?: { id: string; name: string };
    moving?: boolean;
    behind?: string;
    layer?: Record<string, string>;
    over?: string;
    owner?: Element;
    host?: Element | null;
  };
  const out: Mark[] = [];
  const svgUrl = (value: string) => {
    const url = value.match(/url\("?(data:image\/svg\+xml[^"]*)"?\)/)?.[1];
    if (!url) return undefined;
    const comma = url.indexOf(",");
    const body = url.slice(comma + 1).replace(/\\(["'()])/g, "$1");
    try {
      return /;base64/.test(url.slice(0, comma)) ? atob(body) : decodeURIComponent(body);
    } catch {
      return undefined;
    }
  };
  // Where a turned element's corners really are, since its bounding box only says how much room it takes.
  const turned = (node: Element, rect: DOMRect) => {
    let matrix = new DOMMatrix();
    for (let at: Element | null = node; at; at = at.parentElement) {
      const { transform, rotate, scale } = getComputedStyle(at);
      const own = new DOMMatrix(transform === "none" ? "" : transform);
      const spin = /^-?[\d.]+deg$/.test(rotate) ? new DOMMatrix().rotate(parseFloat(rotate)) : new DOMMatrix();
      const [sx, sy = sx] = scale === "none" ? [1] : scale.split(" ").map(Number);
      matrix = spin.scale(sx, sy).multiply(own).multiply(matrix);
    }
    if (Math.abs(matrix.b) < 0.001 && Math.abs(matrix.c) < 0.001 && matrix.a > 0 && matrix.d > 0) return undefined;
    const style = getComputedStyle(node);
    const edges = (...names: string[]) => (style.boxSizing === "border-box" ? 0 : names.reduce((sum, name) => sum + (parseFloat(style.getPropertyValue(name)) || 0), 0));
    const width = parseFloat(style.width) + edges("padding-left", "padding-right", "border-left-width", "border-right-width");
    const height = parseFloat(style.height) + edges("padding-top", "padding-bottom", "border-top-width", "border-bottom-width");
    const [x, y] = [rect.left + rect.width / 2 - origin.left, rect.top + rect.height / 2 - origin.top];
    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([h, v]) => [(h * width) / 2, (v * height) / 2]);
    return { width, height, quad: corners.flatMap(([h, v]) => [x + matrix.a * h + matrix.c * v, y + matrix.b * h + matrix.d * v]) };
  };
  const maskOf = (style: CSSStyleDeclaration) => {
    const image = style.maskImage && style.maskImage !== "none" ? style.maskImage : style.webkitMaskImage;
    const svg = image && image !== "none" ? svgUrl(image) : undefined;
    return svg ? { svg, mask: { size: style.maskSize || "auto", position: style.maskPosition || "0% 0%" } } : undefined;
  };
  // An svg drawn once as a background is an icon too, whatever it sits on.
  const backdropsOf = (style: CSSStyleDeclaration) => {
    const split = (value: string) => value.split(/,\s*(?![^(]*\))/);
    const [repeats, sizes, positions] = [split(style.backgroundRepeat), split(style.backgroundSize), split(style.backgroundPosition)];
    return split(style.backgroundImage.replace(/url\("(?:[^"\\]|\\.)*"\)/g, (url) => `url(${encodeURIComponent(url)})`)).flatMap((layer, i) => {
      const svg = /^url\(url/.test(layer) && repeats[i % repeats.length] === "no-repeat" ? svgUrl(decodeURIComponent(layer.slice(4, -1))) : undefined;
      return svg ? [{ svg, mask: { size: sizes[i % sizes.length], position: positions[i % positions.length] }, coloured: true }] : [];
    });
  };
  // The icon as it is drawn, with every inherited colour and class rule written onto the shapes, so it can be
  // rasterised away from the page. Shapes pulled in by <use> are inlined.
  const serialize = (svg: SVGSVGElement) => {
    const copy = svg.cloneNode(true) as SVGSVGElement;
    const from = [svg as Element, ...svg.querySelectorAll("*")];
    const to = [copy as Element, ...copy.querySelectorAll("*")];
    const DEFAULTS: Record<string, string[]> = {
      "stroke-width": ["1px"], "stroke-linecap": ["butt"], "stroke-linejoin": ["miter"], "stroke-dasharray": ["none"], "stroke-dashoffset": ["0px"],
      "fill-rule": ["nonzero"], "clip-rule": ["nonzero"], "fill-opacity": ["1"], "stroke-opacity": ["1"], opacity: ["1"], display: ["inline", "block"],
      visibility: ["visible"], d: ["none"], r: ["0px"], cx: ["0px"], cy: ["0px"], x: ["0px"], y: ["0px"], rx: ["auto"], ry: ["auto"],
    };
    const keep = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-dashoffset", "fill-rule", "clip-rule", "fill-opacity", "stroke-opacity", "opacity", "display", "visibility", "d", "r", "cx", "cy", "x", "y", "rx", "ry"];
    const geometry = ["d", "r", "cx", "cy", "x", "y", "rx", "ry"];
    from.forEach((node, i) => {
      const style = getComputedStyle(node);
      const target = to[i];
      for (const name of ["class", "style", "id", "aria-hidden", "data-testid", "role", "focusable", ...keep.filter((name) => !geometry.includes(name))]) target.removeAttribute(name);
      for (const name of keep) {
        if (i === 0 && [...geometry, "opacity", "display", "visibility"].includes(name)) continue;
        // Geometry written as an attribute is already on the copy. Only CSS-set geometry needs writing down,
        // and a path's CSS d replaces its attribute, so the drawn path is always written down.
        if (geometry.includes(name) && name !== "d" && node.hasAttribute(name)) continue;
        const value = style.getPropertyValue(name);
        if (value && !DEFAULTS[name]?.includes(value)) (target as SVGElement).style.setProperty(name, normalize(value));
      }
      if (i > 0 && style.transform !== "none") (target as SVGElement).style.setProperty("transform", style.transform);
    });
    to.forEach((node) => {
      if (node.tagName.toLowerCase() !== "use") return;
      const id = node.getAttribute("href") ?? node.getAttribute("xlink:href");
      const source = id?.startsWith("#") ? document.getElementById(id.slice(1)) : null;
      if (!source) return;
      const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("style", node.getAttribute("style") ?? "");
      group.append(...source.cloneNode(true).childNodes);
      node.replaceWith(group);
    });
    const box = svg.viewBox.baseVal;
    const rect = { width: svg.clientWidth || parseFloat(getComputedStyle(svg).width), height: svg.clientHeight || parseFloat(getComputedStyle(svg).height) };
    const view = box && box.width ? [box.x, box.y, box.width, box.height] : [0, 0, rect.width, rect.height];
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("viewBox", view.join(" "));
    copy.removeAttribute("width");
    copy.removeAttribute("height");
    copy.removeAttribute("preserveAspectRatio");
    return new XMLSerializer().serializeToString(copy);
  };
  // What already shows behind an element. A box filled with exactly that colour can't be seen.
  // A shadow root's top elements sit on the element hosting it, so the surface under them is looked for past the root.
  const above = (node: Element) => node.parentElement ?? (node.parentNode instanceof ShadowRoot ? node.parentNode.host : null);
  const behind = (node: Element) => {
    for (let at = above(node); at; at = above(at)) {
      const style = getComputedStyle(at);
      if (style.backgroundImage !== "none") return "";
      // A fill this clear moves what is under it by no more than one step of 255, so the search goes on past it.
      if (alpha(style.backgroundColor) > 0.004) return alpha(style.backgroundColor) === 1 ? toRgba(style.backgroundColor) : "";
    }
    const under = document.elementsFromPoint(Math.max(0, origin.left) + 1, Math.max(0, origin.top) + 1).find((at) => !el.contains(at) && alpha(getComputedStyle(at).backgroundColor) > 0);
    return toRgba(under ? getComputedStyle(under).backgroundColor : "Canvas");
  };
  const unseen = (node: Element, style: CSSStyleDeclaration) =>
    style.backgroundImage === "none" &&
    toRgba(style.backgroundColor) === behind(node) &&
    !shadowed(style) &&
    sides.every(
      (side) =>
        parseFloat(style.getPropertyValue(`border-${side}-width`)) === 0 ||
        style.getPropertyValue(`border-${side}-style`) === "none" ||
        alpha(style.getPropertyValue(`border-${side}-color`)) === 0,
    );

  // Letters kept for copying and drawn by something else on top, such as an icon, leave nothing on screen.
  const clear = (node: Element) => {
    const style = getComputedStyle(node);
    if (alpha(style.webkitTextFillColor) > 0 || style.textShadow !== "none") return false;
    for (let at: Element | null = node; at; at = at.parentElement) if (/text/.test(getComputedStyle(at).backgroundClip)) return false;
    return true;
  };

  // Held by reference: an editor such as ProseMirror strips attributes it didn't write.
  const held: Element[] = ((window as unknown as { __fidelity: Element[] }).__fidelity = []);
  const tag = (node: Element, name: string) => ({ id: String(held.push(node) - 1), name });
  const pseudos = (node: Element) => {
    for (const name of ["::before", "::after"]) {
      const style = getComputedStyle(node, name);
      if (style.content === "none" || style.content === "normal" || style.display === "none") continue;
      const width = parseFloat(style.width);
      const height = parseFloat(style.height);
      if (!(width > 0 && height > 0) || style.scale === "0") continue;
      // A ::before under an opaque ::after that fills the same element is never seen.
      const lid = getComputedStyle(node, "::after");
      const lidded = lid.content !== "none" && lid.position === "absolute" && alpha(lid.backgroundColor) === 1 && sides.every((side) => lid.getPropertyValue(side) === "0px");
      if (name === "::before" && lidded && Number(style.zIndex) < 0 && Number(style.zIndex) <= Number(lid.zIndex)) continue;
      const [backdrop] = backdropsOf(style);
      const drawn = !!backdrop || style.maskImage !== "none" || style.webkitMaskImage !== "none" || /url\(/.test(style.content);
      // Text a stylesheet writes, such as a counter, is read from a layout snapshot afterwards.
      const written = /"[^"]*\S[^"]*"|counter/.test(style.content) && !drawn;
      if (written)
        out.push({ kind: "text", tag: `${node.tagName.toLowerCase()}${name}`, lines: 1, x: null, y: null, width: 0, height: 0, styles: pick(style, TEXT), pseudo: tag(node, name), host: node });
      if (!drawn && !paints(style)) continue;
      if (drawn && alpha(style.backgroundColor) === 0 && style.backgroundImage === "none" && !/url\(/.test(style.content)) continue;
      // A layer that covers the whole element is part of that element's own fill. The part diff folds in the component's own.
      if (!drawn && style.position === "absolute" && ["top", "right", "bottom", "left"].every((side) => style.getPropertyValue(side) === "0px")) {
        if (node === el) continue;
        const own = out.find((mark) => mark.kind === "box" && mark.owner === node);
        if (own) {
          if (Number(style.opacity) > 0 && shadowed(style)) own.over = [own.over, normalize(style.boxShadow)].filter((shadow) => shadow !== "none").join(", ");
          if (Number(style.opacity) > 0 && (style.backgroundImage !== "none" || alpha(style.backgroundColor) > 0)) own.layer = pick(style, BOX);
          continue;
        }
        // One the same colour as the surface under its element paints nothing, like a line backdrop left at the code's own fill.
        if (unseen(node, style)) continue;
        out.push({ kind: "box", tag: node.tagName.toLowerCase(), ...place(node.getBoundingClientRect()), styles: pick(style, BOX), owner: node, host: node.parentElement });
        continue;
      }
      out.push({
        kind: drawn ? "icon" : "box",
        tag: `${node.tagName.toLowerCase()}${name}`,
        x: null,
        y: null,
        width: round(width),
        height: round(height),
        styles: pick(style, drawn ? ICON : BOX),
        art: drawn ? (backdrop ?? maskOf(style)) : undefined,
        pseudo: tag(node, name),
        host: node,
        // A shimmer that never stops is somewhere else at every capture, so only its size and paint are compared.
        moving: node
          .getAnimations({ subtree: true })
          .some(({ effect }) => effect instanceof KeyframeEffect && effect.target === node && effect.pseudoElement === name && effect.getComputedTiming().endTime === Infinity),
      });
    }
  };

  // A layer parked wholly outside a parent that clips it, such as a shine waiting for a hover, paints nothing, and neither does what it clips.
  const clippedAway = (node: Element, rect: DOMRect, style: CSSStyleDeclaration) => {
    const clips = (value: string) => value === "hidden" || value === "clip";
    const around = node.parentElement;
    if (!around || rect.width * rect.height === 0 || style.position !== "absolute" || !clips(style.overflowX) || !clips(style.overflowY)) return false;
    const outer = getComputedStyle(around);
    if (outer.position === "static" || !clips(outer.overflowX) || !clips(outer.overflowY)) return false;
    const edge = around.getBoundingClientRect();
    return rect.right <= edge.left + 0.01 || rect.left >= edge.right - 0.01 || rect.bottom <= edge.top + 0.01 || rect.top >= edge.bottom - 0.01;
  };

  // Text typed into a control, its placeholder or a select's choice isn't a text node, so measure it by hand.
  const control = (node: Element) => {
    const field = node as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const placeholder = "placeholder" in field && !field.value ? field.placeholder : "";
    const text = (field instanceof HTMLSelectElement ? (field.selectedOptions[0]?.textContent ?? "") : field.value || placeholder).replace(/\s+/g, " ").trim();
    const kind = field instanceof HTMLInputElement ? field.type : "";
    if (!text || ["checkbox", "radio", "range", "hidden", "file", "color", "image", "password"].includes(kind) || !visible(node) || hidden(node)) return;
    const style = getComputedStyle(node);
    const shown = placeholder ? getComputedStyle(node, "::placeholder") : style;
    const context = document.createElement("canvas").getContext("2d")!;
    context.font = `${shown.fontStyle} ${shown.fontWeight} ${shown.fontSize} ${shown.fontFamily}`;
    context.letterSpacing = shown.letterSpacing === "normal" ? "0px" : shown.letterSpacing;
    const size = context.measureText(text);
    // A canvas rounds a font's height to whole pixels, while a line of text on a true 2x page rounds to half ones.
    const ruler = document.body.appendChild(document.createElement("span"));
    ruler.style.cssText = `all: initial; position: absolute; visibility: hidden; white-space: pre; line-height: normal; font: ${context.font}`;
    ruler.textContent = text;
    const inner = document.createRange();
    inner.selectNodeContents(ruler);
    const height = inner.getBoundingClientRect().height || size.fontBoundingBoxAscent + size.fontBoundingBoxDescent;
    ruler.remove();
    const rect = node.getBoundingClientRect();
    const edge = (side: string) => parseFloat(style.getPropertyValue(`padding-${side}`)) + parseFloat(style.getPropertyValue(`border-${side}-width`));
    const room = rect.height - edge("top") - edge("bottom");
    const line = parseFloat(style.lineHeight) || height;
    const top = node instanceof HTMLTextAreaElement ? (line - height) / 2 : (room - height) / 2;
    const free = rect.width - edge("left") - edge("right") - size.width;
    const shift = style.textAlign === "center" ? free / 2 : /^(right|end)$/.test(style.textAlign) ? free : 0;
    const at = new DOMRect(rect.left + edge("left") + shift, rect.top + edge("top") + top, size.width, height);
    out.push({ kind: "text", tag: node.tagName.toLowerCase(), text, lines: 1, ...place(at), styles: { ...pick(style, TEXT), color: toRgba(shown.color) }, host: node });
  };

  // A native <progress> draws its value in a shadow tree only the devtools protocol can read.
  const native = (node: Element) => {
    if (node instanceof HTMLProgressElement && node.position > 0)
      out.push({ kind: "box", tag: "progress", x: null, y: null, width: 0, height: 0, styles: {}, pseudo: tag(node, "-webkit-progress-value") });
  };

  const walk = (node: Element) => {
    native(node);
    if (node.matches("input, textarea, select")) return control(node);
    // A web component draws its light-DOM content through a slot in its shadow tree, so read what the slot shows.
    const slotted = node instanceof HTMLSlotElement ? node.assignedNodes({ flatten: true }) : [];
    for (const child of slotted.length ? slotted : (node.shadowRoot ?? node).childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        // React splits "{count} items" into several text nodes. Neighbours read as one run.
        const joined = (at: Node | null) => {
          while (at?.nodeType === Node.COMMENT_NODE) at = at.previousSibling;
          return at?.nodeType === Node.TEXT_NODE;
        };
        if (joined(child.previousSibling)) continue;
        let last: Node = child;
        let content = child.textContent ?? "";
        for (let at = child.nextSibling; at && (at.nodeType === Node.TEXT_NODE || at.nodeType === Node.COMMENT_NODE); at = at.nextSibling) {
          if (at.nodeType !== Node.TEXT_NODE) continue;
          last = at;
          content += at.textContent ?? "";
        }
        const text = content.replace(/\s+/g, " ").trim();
        // Slotted text takes its styles from the slot it shows through, not from the host it sits in.
        const parent = (child as Text).assignedSlot ?? child.parentElement;
        if (!text || !parent || !visible(parent) || hidden(parent) || clear(parent)) continue;
        const range = document.createRange();
        // Indentation and trailing spaces draw nothing, so measure from the first letter to the last.
        const nodes: Node[] = [];
        for (let at: Node | null = child; at; at = at === last ? null : at.nextSibling) if (at.nodeType === Node.TEXT_NODE) nodes.push(at);
        const first = nodes.find((node) => node.textContent?.trim()) ?? child;
        const end = nodes.findLast((node) => node.textContent?.trim()) ?? last;
        range.setStart(first, (first.textContent ?? "").search(/\S/));
        range.setEnd(end, (end.textContent ?? "").trimEnd().length);
        const rect = range.getBoundingClientRect();
        if (rect.width * rect.height < 2) continue;
        const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size;
        out.push({ kind: "text", tag: parent.tagName.toLowerCase(), text, lines, ...place(rect), styles: { ...pick(getComputedStyle(parent), TEXT), "text-decoration-line": lined(parent) }, host: parent });
        continue;
      }
      if (!(child instanceof Element) || !visible(child)) continue;
      const rect = child.getBoundingClientRect();
      const style = getComputedStyle(child);
      const tag = child.tagName.toLowerCase();
      // A control kept for forms but clipped to a pixel, such as a native select behind a custom one, paints nothing either.
      if (clippedAway(child, rect, style) || hidden(child)) continue;
      if (tag === "img") {
        if (rect.width > 0 && rect.height > 0) out.push({ kind: "icon", tag, ...place(rect), styles: pick(style, ["opacity"]), host: node });
        continue;
      }
      const masked = maskOf(style);
      if (masked && rect.width > 0 && rect.height > 0) {
        out.push({ kind: "icon", tag, ...place(rect), styles: pick(style, ICON), art: { ...masked, mask: { ...masked.mask, ...turned(child, rect) } }, host: node });
        continue;
      }
      const backdrops = backdropsOf(style);
      if (rect.width > 0 && rect.height > 0)
        for (const art of backdrops) out.push({ kind: "icon", tag, ...place(rect), styles: pick(style, ICON), art, host: node });
      if (tag === "svg") {
        // An icon's box is often larger than what it draws, so place the shapes that paint, not the svg.
        const painted = (value: string) => value !== "none" && (/url\(/.test(value) || alpha(value) > 0);
        const shapes = [...child.querySelectorAll("path, circle, ellipse, rect, line, polyline, polygon, use, text")].filter((shape) => {
          const inner = getComputedStyle(shape);
          return (
            inner.display !== "none" &&
            inner.visibility !== "hidden" &&
            (painted(inner.fill) || (painted(inner.stroke) && parseFloat(inner.strokeWidth) > 0))
          );
        });
        if (!shapes.length) continue;
        const boxes = shapes.map((shape) => shape.getBoundingClientRect());
        const left = Math.min(...boxes.map((b) => b.left));
        const top = Math.min(...boxes.map((b) => b.top));
        const drawn = new DOMRect(left, top, Math.max(...boxes.map((b) => b.right)) - left, Math.max(...boxes.map((b) => b.bottom)) - top);
        if (drawn.width + drawn.height === 0) continue;
        const inner = getComputedStyle(shapes[0]);
        const styles = pick(style, ["opacity"]);
        styles.fill = normalize(inner.fill);
        styles.stroke = normalize(inner.stroke);
        styles["stroke-width"] = inner.strokeWidth;
        const root = child as SVGSVGElement;
        const ctm = root.getScreenCTM();
        const art = ctm
          ? { svg: serialize(root), matrix: [ctm.a, ctm.b, ctm.c, ctm.d, ctm.e - origin.left, ctm.f - origin.top] }
          : undefined;
        out.push({ kind: "icon", tag, ...place(drawn), styles, art, host: node });
        continue;
      }
      if (child instanceof SVGElement) continue;
      if (rect.width > 0 && rect.height > 0 && paints(style) && !unseen(child, style) && !child.hasAttribute("data-fidelity-part")) {
        const styles = pick(style, BOX);
        if (backdrops.length) styles["background-image"] = "none";
        out.push({ kind: "box", tag, ...place(rect), styles, behind: behind(child) || undefined, over: "none", owner: child, host: node });
      }
      pseudos(child);
      walk(child);
    }
  };
  for (const art of backdropsOf(getComputedStyle(el)))
    out.push({ kind: "icon", tag: el.tagName.toLowerCase(), ...place(origin), styles: pick(getComputedStyle(el), ICON), art });
  pseudos(el);
  walk(el);
  sample.remove();
  return out.map(({ owner: _, host, ...mark }) => {
    const opacity = Number(mark.styles.opacity ?? 1) * dimmed(host);
    const styles: Record<string, string> = { ...mark.styles, opacity: String(Math.round(opacity * 1000) / 1000) };
    return { ...mark, styles };
  });
}

// The first solid colour behind a component.
export function groundOf(el: Element) {
  for (let at = el.parentElement; at; at = at.parentElement) {
    const { backgroundColor } = getComputedStyle(at);
    if (/^rgb\(/.test(backgroundColor) || /^(oklch|lab|lch|oklab|color)\([^/]+\)$/.test(backgroundColor)) return backgroundColor;
  }
  return undefined;
}

// A component stretched past its container still has to stand on the colour, so every filled ancestor gets it.
export function standOn(el: Element, colour: string) {
  for (let at = el.parentElement; at; at = at.parentElement)
    if (at === document.body || !/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(at).backgroundColor)) at.style.setProperty("background-color", colour, "important");
}

// Real components often stretch to fill a wide page while the fixture's container is narrower. Resize the
// container, never the component, and only keep it when the component follows to exactly the same width.
export function fitContainer(el: Element, width: number) {
  const parent = el.parentElement as HTMLElement | null;
  const current = el.getBoundingClientRect().width;
  if (!parent || Math.abs(current - width) <= 0.5) return false;
  for (let at: HTMLElement | null = parent; at && at !== document.body; at = at.parentElement) {
    const before = { width: at.style.width, maxWidth: at.style.maxWidth, flex: at.style.flex };
    const own = at.getBoundingClientRect().width;
    at.style.maxWidth = "none";
    at.style.flex = "none";
    at.style.width = `${own + width - current}px`;
    if (getComputedStyle(at).boxSizing === "content-box") {
      const style = getComputedStyle(at);
      const extra = ["padding-left", "padding-right", "border-left-width", "border-right-width"].reduce((sum, name) => sum + parseFloat(style.getPropertyValue(name)), 0);
      at.style.width = `${own + width - current - extra}px`;
    }
    if (Math.abs(el.getBoundingClientRect().width - width) <= 0.5) return true;
    Object.assign(at.style, before);
  }
  return false;
}

// Puts the reference's text into the replica, run for run in document order, so text-driven sizes line up
// and only styling is left to compare. Does nothing when the two sides hold a different number of runs.
export function borrowText(el: Element, texts: string[]) {
  const hidden = (node: Element) => {
    for (let at: Element | null = node; at && at !== el.parentElement; at = at.parentElement) {
      const style = getComputedStyle(at);
      const rect = at.getBoundingClientRect();
      if (style.clip === "rect(0px, 0px, 0px, 0px)" || /inset\(50%\)/.test(style.clipPath)) return true;
      if ((rect.width <= 1 || rect.height <= 1) && style.overflow !== "visible") return true;
    }
    return false;
  };
  type Field = HTMLInputElement | HTMLTextAreaElement;
  const runs: (Text | Field)[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let node: Node | null = walker.currentNode; node; node = walker.nextNode()) {
    if (node instanceof Element) {
      const field = node.matches("input:not([type=checkbox], [type=radio], [type=range], [type=hidden], [type=file]), textarea") ? (node as Field) : undefined;
      if (field && (field.value || field.placeholder) && field.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !hidden(field)) runs.push(field);
      continue;
    }
    if (!(node instanceof Text)) continue;
    let before: Node | null = node.previousSibling;
    while (before?.nodeType === Node.COMMENT_NODE) before = before.previousSibling;
    if (before?.nodeType === Node.TEXT_NODE) {
      let head: Node = before;
      for (let at: Node | null = before; at && (at.nodeType === Node.TEXT_NODE || at.nodeType === Node.COMMENT_NODE); at = at.previousSibling)
        if (at.nodeType === Node.TEXT_NODE) head = at;
      head.textContent += node.textContent ?? "";
      node.textContent = "";
      continue;
    }
    const parent = node.parentElement;
    if (!node.textContent?.trim() || !parent || parent.closest("svg")) continue;
    if (getComputedStyle(parent).display !== "contents" && !parent.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    if (hidden(parent)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rect = range.getBoundingClientRect();
    if (rect.width * rect.height < 2) continue;
    runs.push(node);
  }
  if (runs.length !== texts.length) return false;
  runs.forEach((node, i) => {
    if (!(node instanceof Text)) {
      if (node.value) node.value = texts[i];
      else node.placeholder = texts[i];
      return;
    }
    const [, lead, , trail] = (node.textContent ?? "").match(/^(\s*)([\s\S]*?)(\s*)$/) ?? [];
    node.textContent = `${lead ?? ""}${texts[i]}${trail ?? ""}`;
  });
  return true;
}

// Runs on a blank page. Rasterises each icon at 8x where it sits, so a stroked svg, a filled svg and a CSS mask
// that draw the same thing read the same: where the ink is, what colour it is and what shape it makes.
export async function rasterise(icons: { svg: string; matrix: number[]; ink?: string }[]) {
  const SCALE = 8;
  const GRID = 12;
  return Promise.all(
    icons.map(async ({ svg, matrix, ink }) => {
      const view = svg.match(/viewBox=["']([^"']+)["']/)?.[1].trim().split(/[\s,]+/).map(Number) ?? [0, 0, 16, 16];
      const sized = svg.replace(/<svg\b([^>]*)>/, (_, attrs: string) => {
        const rest = attrs.replace(/\s(width|height)=["'][^"']*["']/g, "");
        const ns = /xmlns=/.test(rest) ? "" : ' xmlns="http://www.w3.org/2000/svg"';
        return `<svg${ns}${rest} width="${view[2] * 32}" height="${view[3] * 32}">`;
      });
      const image = new Image();
      image.src = `data:image/svg+xml,${encodeURIComponent(sized)}`;
      try {
        await image.decode();
      } catch {
        return null;
      }
      const [a, b, c, d, e, f] = matrix;
      const corners = [[view[0], view[1]], [view[0] + view[2], view[1]], [view[0], view[1] + view[3]], [view[0] + view[2], view[1] + view[3]]];
      const xs = corners.map(([x, y]) => a * x + c * y + e);
      const ys = corners.map(([x, y]) => b * x + d * y + f);
      const left = Math.floor(Math.min(...xs)) - 1;
      const top = Math.floor(Math.min(...ys)) - 1;
      const width = Math.ceil((Math.max(...xs) - left + 1) * SCALE);
      const height = Math.ceil((Math.max(...ys) - top + 1) * SCALE);
      if (!(width > 0 && height > 0) || width * height > 4e7) return null;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { willReadFrequently: true })!;
      context.setTransform(a * SCALE, b * SCALE, c * SCALE, d * SCALE, (e - left) * SCALE, (f - top) * SCALE);
      context.drawImage(image, view[0], view[1], view[2], view[3]);
      // A mask is painted before it is measured, so its colour goes through the same screen rounding as an svg's.
      if (ink) {
        context.globalCompositeOperation = "source-in";
        context.fillStyle = ink;
        context.fillRect(view[0], view[1], view[2], view[3]);
      }
      const { data } = context.getImageData(0, 0, width, height);
      let [x0, y0, x1, y1, total, red, green, blue, peak] = [width, height, -1, -1, 0, 0, 0, 0, 0];
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          const alpha = data[i + 3];
          if (alpha > peak) peak = alpha;
          if (alpha < 8) continue;
          total += alpha;
          red += data[i] * alpha;
          green += data[i + 1] * alpha;
          blue += data[i + 2] * alpha;
          if (alpha < 100) continue;
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      if (x1 < 0) return { empty: true as const };
      const cells = new Array(GRID * GRID).fill(0);
      const [w, h] = [x1 - x0 + 1, y1 - y0 + 1];
      for (let y = y0; y <= y1; y++)
        for (let x = x0; x <= x1; x++) {
          const cell = Math.min(GRID - 1, Math.floor(((y - y0) / h) * GRID)) * GRID + Math.min(GRID - 1, Math.floor(((x - x0) / w) * GRID));
          cells[cell] += data[(y * width + x) * 4 + 3] / peak;
        }
      const perCell = (w * h) / (GRID * GRID);
      const round = (n: number) => Math.round(n * 100) / 100;
      return {
        empty: false as const,
        x: round(left + x0 / SCALE),
        y: round(top + y0 / SCALE),
        width: round(w / SCALE),
        height: round(h / SCALE),
        ink: `rgba(${Math.round(red / total)}, ${Math.round(green / total)}, ${Math.round(blue / total)}, ${round(peak / 255)})`,
        shape: cells.map((value: number) => Math.min(9, Math.round((value / perCell) * 9))).join(""),
      };
    }),
  );
}
