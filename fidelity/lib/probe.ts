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
    pseudo[name] = read(style, pseudoProperties);
  }

  for (const marked of document.querySelectorAll("[data-fidelity-text]")) marked.removeAttribute("data-fidelity-text");
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.textContent?.trim() && node.parentElement) {
      node.parentElement.setAttribute("data-fidelity-text", "");
      break;
    }
  }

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

  const sides = ["top", "right", "bottom", "left"];
  const TEXT = ["color", "font-size", "font-weight", "font-style", "line-height", "letter-spacing", "text-transform", "text-decoration-line"];
  const BOX = [
    "background-color",
    "background-image",
    "box-shadow",
    "opacity",
    ...sides.flatMap((side) => [`border-${side}-width`, `border-${side}-style`, `border-${side}-color`]),
    "border-top-left-radius",
    "border-top-right-radius",
    "border-bottom-right-radius",
    "border-bottom-left-radius",
  ];
  const ICON = ["color", "fill", "stroke", "stroke-width", "opacity", "background-color"];
  const alpha = (value: string) => Number(toRgba(value).match(/rgba\([\d.]+, [\d.]+, [\d.]+, ([\d.]+)\)/)?.[1] ?? 0);
  const paints = (style: CSSStyleDeclaration) =>
    alpha(style.backgroundColor) > 0 ||
    style.backgroundImage !== "none" ||
    (style.boxShadow !== "none" && alpha(style.boxShadow.match(/rgba?\([^)]*\)|color\([^)]*\)/)?.[0] ?? "") > 0) ||
    sides.some(
      (side) =>
        parseFloat(style.getPropertyValue(`border-${side}-width`)) > 0 &&
        style.getPropertyValue(`border-${side}-style`) !== "none" &&
        alpha(style.getPropertyValue(`border-${side}-color`)) > 0,
    );

  const origin = el.getBoundingClientRect();
  const round = (n: number) => Math.round(n * 100) / 100;
  const place = (rect: DOMRect) => ({
    x: round(rect.left - origin.left),
    y: round(rect.top - origin.top),
    width: round(rect.width),
    height: round(rect.height),
  });
  const visible = (node: Element) => node.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  // Text clipped to a pixel for screen readers (sr-only, visually hidden) paints nothing.
  const hidden = (node: Element) => {
    for (let at: Element | null = node; at && at !== el.parentElement; at = at.parentElement) {
      const style = getComputedStyle(at);
      const rect = at.getBoundingClientRect();
      if (style.clip === "rect(0px, 0px, 0px, 0px)" || /inset\(50%\)/.test(style.clipPath)) return true;
      if ((rect.width <= 1 || rect.height <= 1) && style.overflow !== "visible") return true;
    }
    return false;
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
  };
  const out: Mark[] = [];

  const pseudos = (node: Element) => {
    for (const name of ["::before", "::after"]) {
      const style = getComputedStyle(node, name);
      if (style.content === "none" || style.content === "normal" || style.display === "none") continue;
      const width = parseFloat(style.width);
      const height = parseFloat(style.height);
      if (!(width > 0 && height > 0)) continue;
      const drawn = style.maskImage !== "none" || style.webkitMaskImage !== "none" || /url\(/.test(style.content);
      if (!drawn && !paints(style)) continue;
      // A layer that covers the whole element is part of that element's own fill, which the part diff folds in.
      if (style.position === "absolute" && ["top", "right", "bottom", "left"].every((side) => style.getPropertyValue(side) === "0px")) continue;
      out.push({
        kind: drawn ? "icon" : "box",
        tag: `${node.tagName.toLowerCase()}${name}`,
        x: null,
        y: null,
        width: round(width),
        height: round(height),
        styles: pick(style, drawn ? ICON : BOX),
      });
    }
  };

  const walk = (node: Element) => {
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = (child.textContent ?? "").replace(/\s+/g, " ").trim();
        const parent = child.parentElement;
        if (!text || !parent || !visible(parent) || hidden(parent)) continue;
        const range = document.createRange();
        range.selectNodeContents(child);
        const rect = range.getBoundingClientRect();
        if (rect.width * rect.height < 2) continue;
        const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size;
        out.push({ kind: "text", tag: parent.tagName.toLowerCase(), text, lines, ...place(rect), styles: pick(getComputedStyle(parent), TEXT) });
        continue;
      }
      if (!(child instanceof Element) || !visible(child)) continue;
      const rect = child.getBoundingClientRect();
      const style = getComputedStyle(child);
      const tag = child.tagName.toLowerCase();
      if (tag === "img") {
        if (rect.width > 0 && rect.height > 0) out.push({ kind: "icon", tag, ...place(rect), styles: pick(style, ICON) });
        continue;
      }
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
        if (drawn.width * drawn.height === 0 && drawn.width + drawn.height === 0) continue;
        const inner = getComputedStyle(shapes[0]);
        const styles = pick(style, ["opacity"]);
        styles.fill = normalize(inner.fill);
        styles.stroke = normalize(inner.stroke);
        styles["stroke-width"] = inner.strokeWidth;
        out.push({ kind: "icon", tag, ...place(drawn), styles });
        continue;
      }
      if (child instanceof SVGElement) continue;
      if (rect.width > 0 && rect.height > 0 && paints(style)) out.push({ kind: "box", tag, ...place(rect), styles: pick(style, BOX) });
      pseudos(child);
      walk(child);
    }
  };
  walk(el);
  sample.remove();
  return out;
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
  const runs: Text[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const parent = node.parentElement;
    if (!node.textContent?.trim() || !parent || parent.closest("svg")) continue;
    if (!parent.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || hidden(parent)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rect = range.getBoundingClientRect();
    if (rect.width * rect.height < 2) continue;
    runs.push(node);
  }
  if (runs.length !== texts.length) return { borrowed: false, replica: runs.length, reference: texts.length };
  runs.forEach((node, i) => {
    const [, lead, , trail] = (node.textContent ?? "").match(/^(\s*)([\s\S]*?)(\s*)$/) ?? [];
    node.textContent = `${lead ?? ""}${texts[i]}${trail ?? ""}`;
  });
  return { borrowed: true, replica: runs.length, reference: texts.length };
}
