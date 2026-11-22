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
