import type { BrowserContext, CDPSession, Locator, Page } from "@playwright/test";
import { atRest, borrowText, fitContainer, gone, groundOf, hydrated, marks, PROPERTIES, PSEUDO_PROPERTIES, probe, rasterise, settle, slowTimers, standOn, startFrames, startMotion, still, stopFrames, stopMotion } from "./probe.ts";
import type { Animation, Fingerprint, Frame, Mark, Part, PseudoState, Step } from "./types.ts";

const expand = (value: string) =>
  value.replace(/\$([A-Z][A-Z0-9_]*)/g, (match, name: string) => {
    const env = process.env[name];
    if (env === undefined) throw new Error(`${match} is used by a target but not set in the environment`);
    return env;
  });

// `brisk` ends a wait as soon as the page stops moving. A live app can be waiting on its server, so only a replica gets that,
// and not straight after a hover or a focus, which can take a moment to open something.
export async function run(page: Page, steps: Step[] = [], brisk = false) {
  for (const [i, step] of steps.entries()) {
    const before = steps[i - 1] ?? {};
    const delayed = "hover" in before || "mouse" in before || "focus" in before || "tabTo" in before;
    if ("click" in step) await page.locator(step.click).first().click();
    else if ("hover" in step) await page.locator(step.hover).first().hover();
    else if ("mouse" in step) await page.mouse.move(...step.mouse);
    else if ("focus" in step) await page.locator(step.focus).first().focus();
    else if ("tabTo" in step) await tabTo(page, step.tabTo);
    else if ("press" in step) await page.keyboard.press(step.press);
    else if ("wait" in step) await (brisk && !delayed ? page.evaluate(still, step.wait) : page.waitForTimeout(step.wait));
    else if ("waitFor" in step) await page.locator(step.waitFor).first().waitFor();
    else if ("evaluate" in step) await page.evaluate(step.evaluate);
  }
}

async function tabTo(page: Page, selector: string) {
  const target = page.locator(selector).first();
  const focused = () =>
    target.evaluate((el) => {
      const active = document.activeElement;
      return !!active && active !== document.body && (el === active || el.contains(active) || active.contains(el));
    });
  await target.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  for (let presses = 0; !(await focused()); presses++) {
    if (presses === 40) throw new Error(`Tab never reached ${selector}`);
    await page.keyboard.press("Tab");
  }
}

export async function open(page: Page, url: string) {
  await page.goto(expand(url), { waitUntil: "load" });
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
}

// A fixture has nothing to fetch once React has taken over all of it, so there is no need to wait for a quiet network.
export async function openFixture(page: Page, url: string) {
  await page.goto(url, { waitUntil: "load" });
  await page.waitForFunction(hydrated, undefined, { timeout: 5000 }).catch(() => {});
}

async function nodeId(cdp: CDPSession, selector: string) {
  const { root } = await cdp.send("DOM.getDocument", { depth: -1, pierce: true });
  const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector });
  return nodeId || undefined;
}

export type Side = "reference" | "replica";

type Painted = ReturnType<typeof marks>;

const round = (n: number) => Math.round(n * 100) / 100;

async function heldNode(cdp: CDPSession, id: string) {
  const { result } = await cdp.send("Runtime.evaluate", { expression: `window.__fidelity?.[${id}]` });
  if (!result.objectId) return undefined;
  await cdp.send("DOM.getDocument", { depth: 0 });
  return (await cdp.send("DOM.requestNode", { objectId: result.objectId })).nodeId || undefined;
}

// Where an svg used as a mask lands inside its box, as svg units -> page pixels.
function maskMatrix(svg: string, size: string, position: string, width: number, height: number, quad: number[]) {
  const view = svg.match(/viewBox=["']([^"']+)["']/)?.[1].trim().split(/[\s,]+/).map(Number);
  const own = (name: string) => Number(svg.match(new RegExp(`<svg[^>]*\\s${name}=["']([\\d.]+)`))?.[1]);
  const [vx, vy, vw, vh] = view ?? [0, 0, own("width") || 16, own("height") || 16];
  const fit = Math.min(width / vw, height / vh);
  const given = size.split(",")[0].trim().split(/\s+/);
  const length = (value: string | undefined, full: number) =>
    value?.endsWith("%") ? (parseFloat(value) / 100) * full : value?.endsWith("px") ? parseFloat(value) : undefined;
  let w = length(given[0], width);
  let h = length(given[1], height);
  if (given[0] === "contain") [w, h] = [vw * fit, vh * fit];
  else if (given[0] === "cover") [w, h] = [vw * Math.max(width / vw, height / vh), vh * Math.max(width / vw, height / vh)];
  else if (w === undefined && h === undefined) [w, h] = own("width") ? [own("width"), own("height") || own("width")] : [vw * fit, vh * fit];
  else {
    w ??= (h! * vw) / vh;
    h ??= (w * vh) / vw;
  }
  // The svg keeps its own proportions inside the mask tile.
  const scale = Math.min(w! / vw, h! / vh);
  const at = position.split(",")[0].trim().match(/calc\([^)]*\)|\S+/g) ?? [];
  const offset = (value: string | undefined, free: number) =>
    value?.startsWith("calc(")
      ? [...value.matchAll(/(?:([+-]) )?(-?[\d.]+)(%|px)/g)].reduce((sum, [, sign, n, unit]) => sum + (sign === "-" ? -1 : 1) * (unit === "%" ? (Number(n) / 100) * free : Number(n)), 0)
      : value?.endsWith("%")
        ? (parseFloat(value) / 100) * free
        : value?.endsWith("px")
          ? parseFloat(value)
          : 0;
  const x = offset(at[0], width - w!) + (w! - vw * scale) / 2 - vx * scale;
  const y = offset(at[1] ?? at[0], height - h!) + (h! - vh * scale) / 2 - vy * scale;
  const [ax, ay, bx, by, , , dx, dy] = quad;
  const [ux, uy, wx, wy] = [(bx - ax) / width, (by - ay) / width, (dx - ax) / height, (dy - ay) / height];
  return [ux * scale, uy * scale, wx * scale, wy * scale, ax + ux * x + wx * y, ay + uy * x + wy * y];
}

// The text each pseudo-element draws and where, in viewport pixels, by backend node id.
async function textOf(cdp: CDPSession) {
  // A browser started at double scale, as for `trueScale`, lays its snapshot out in screen pixels. An emulated scale doesn't.
  const { cssLayoutViewport, layoutViewport } = await cdp.send("Page.getLayoutMetrics");
  const scale = layoutViewport.clientWidth / cssLayoutViewport.clientWidth || 1;
  const { documents, strings } = await cdp.send("DOMSnapshot.captureSnapshot", { computedStyles: [] });
  const out = new Map<number, { text: string; x: number; y: number; width: number; height: number }>();
  const { nodes, layout, scrollOffsetX = 0, scrollOffsetY = 0 } = documents[0];
  layout.nodeIndex.forEach((index, i) => {
    // The snapshot hangs a pseudo-element's text off the pseudo-element itself or off a child of it.
    const holder = [index, nodes.parentIndex?.[index] ?? -1].find((at) => nodes.pseudoType?.index.includes(at));
    const owner = holder === undefined ? undefined : nodes.backendNodeId?.[holder];
    const text = strings[layout.text[i]]?.trim();
    if (!text || owner === undefined) return;
    const [x, y, width, height] = layout.bounds[i];
    out.set(owner, { text, x: (x - scrollOffsetX) / scale, y: (y - scrollOffsetY) / scale, width: width / scale, height: height / scale });
  });
  return out;
}

async function progressValue(cdp: CDPSession, owner: number) {
  const { node } = await cdp.send("DOM.describeNode", { nodeId: owner, depth: -1, pierce: true });
  type Node = typeof node;
  const search = (at: Node): Node | undefined => {
    const index = at.attributes?.indexOf("pseudo") ?? -1;
    if (index > -1 && at.attributes?.[index + 1] === "-webkit-progress-value") return at;
    for (const child of [...(at.shadowRoots ?? []), ...(at.children ?? [])]) {
      const found = search(child);
      if (found) return found;
    }
  };
  const value = search(node);
  if (!value) return undefined;
  const { object } = await cdp.send("DOM.resolveNode", { backendNodeId: value.backendNodeId });
  const { result } = await cdp.send("Runtime.callFunctionOn", {
    objectId: object.objectId,
    returnByValue: true,
    functionDeclaration: `function () {
      const { x, y, width, height } = this.getBoundingClientRect();
      const style = getComputedStyle(this);
      const color = (value) => {
        const rgb = value.match(/rgba?\\(([\\d.]+), ([\\d.]+), ([\\d.]+)(?:, ([\\d.]+))?\\)/);
        return rgb ? \`rgba(\${rgb[1]}, \${rgb[2]}, \${rgb[3]}, \${rgb[4] ?? 1})\` : value;
      };
      const corners = ["top-left", "top-right", "bottom-right", "bottom-left"].map((corner) => \`border-\${corner}-radius\`);
      return { x, y, width, height, styles: { "background-color": color(style.backgroundColor), ...Object.fromEntries(corners.map((name) => [name, style.getPropertyValue(name)])) } };
    }`,
  });
  return result.value as { x: number; y: number; width: number; height: number; styles: Record<string, string> } | undefined;
}

// Icons are drawn on an empty page, away from the styles of the one they came from. A context can lend one to every test
// in it. Any other, such as a desktop app someone has open, gets a page that closes straight after.
const blanks = new WeakMap<BrowserContext, Page>();
export const lendBlank = async (context: BrowserContext) => blanks.set(context, await context.newPage());

// Gives pseudo-elements a position, which the page itself can't read, and measures every icon by its ink.
async function draw(page: Page, cdp: CDPSession, painted: Painted, locator: Locator): Promise<Mark[]> {
  const origin = await locator.evaluate((el) => {
    const { left, top } = el.getBoundingClientRect();
    return { left, top };
  });
  const written = painted.some((mark) => mark.pseudo && mark.kind === "text") ? await textOf(cdp) : undefined;
  for (const mark of painted) {
    if (!mark.pseudo) continue;
    const { id, name } = mark.pseudo;
    const owner = await heldNode(cdp, id);
    if (!owner) continue;
    if (name === "-webkit-progress-value") {
      const bar = await progressValue(cdp, owner);
      if (bar) Object.assign(mark, { styles: bar.styles, x: round(bar.x - origin.left), y: round(bar.y - origin.top), width: round(bar.width), height: round(bar.height) });
      continue;
    }
    const { node } = await cdp.send("DOM.describeNode", { nodeId: owner, depth: 0 });
    if (mark.kind === "text") {
      const id = node.pseudoElements?.find(({ pseudoType }) => `::${pseudoType}` === name)?.backendNodeId;
      const at = id === undefined ? undefined : written?.get(id);
      if (at) Object.assign(mark, { text: at.text, x: round(at.x - origin.left), y: round(at.y - origin.top), width: round(at.width), height: round(at.height) });
      continue;
    }
    const pseudo = node.pseudoElements?.find(({ pseudoType }) => `::${pseudoType}` === name);
    const quad = pseudo && (await cdp.send("DOM.getContentQuads", { backendNodeId: pseudo.backendNodeId }).catch(() => undefined))?.quads[0];
    if (!quad) continue;
    const local = quad.map((value, i) => value - (i % 2 ? origin.top : origin.left));
    const xs = local.filter((_, i) => i % 2 === 0);
    const ys = local.filter((_, i) => i % 2 === 1);
    const [w, h] = [mark.width, mark.height];
    mark.x = round(Math.min(...xs));
    mark.y = round(Math.min(...ys));
    mark.width = round(Math.max(...xs) - Math.min(...xs));
    mark.height = round(Math.max(...ys) - Math.min(...ys));
    if (mark.moving) mark.x = mark.y = null;
    if (mark.art?.mask) mark.art.matrix = maskMatrix(mark.art.svg, mark.art.mask.size, mark.art.mask.position, w, h, local);
  }
  for (const mark of painted) {
    if (!mark.art?.mask || mark.art.matrix || mark.x === null || mark.y === null) continue;
    const [x, y, w, h] = [mark.x, mark.y, mark.width, mark.height];
    const { size, position, width = w, height = h, quad = [x, y, x + w, y, x + w, y + h, x, y + h] } = mark.art.mask;
    mark.art.matrix = maskMatrix(mark.art.svg, size, position, width, height, quad);
  }

  const icons = painted.filter((mark) => mark.art?.matrix);
  const inks: Awaited<ReturnType<typeof rasterise>> = [];
  if (icons.length) {
    const lent = blanks.get(page.context());
    const blank = lent ?? (await page.context().newPage());
    try {
      inks.push(
        ...(await blank.evaluate(
          rasterise,
          icons.map(({ art, styles }) => ({ svg: art!.svg, matrix: art!.matrix!, ink: art!.mask && !art!.coloured ? styles["background-color"] : undefined })),
        )),
      );
    } finally {
      if (!lent) await blank.close();
    }
  }
  const out: Mark[] = [];
  for (const { art, pseudo, moving: _, ...mark } of painted) {
    // A pseudo-element whose content came out empty, like a placeholder still waiting for its attribute.
    if (pseudo && mark.kind === "text" && !mark.text) continue;
    const at = art?.matrix ? icons.findIndex((icon) => icon.art === art) : -1;
    const ink = at === -1 ? null : inks[at];
    if (!ink) {
      out.push(mark);
      continue;
    }
    if (ink.empty) continue;
    const { x, y, width, height, shape } = ink;
    const opacity = mark.styles.opacity ?? "1";
    out.push({ ...mark, x, y, width, height, styles: { ink: ink.ink, opacity }, shape, svg: art!.svg });
  }
  return out;
}

export async function fingerprint(
  page: Page,
  part: Part,
  side: Side,
  options: { force?: PseudoState[]; screenshot?: string; marks?: boolean } = {},
): Promise<Fingerprint | null> {
  const [, selector, pseudoElement] = part[side].match(/^(.*?)(::before|::after)?$/) ?? [];
  const locator = page.locator(selector).first();
  try {
    await locator.waitFor({ state: "visible", timeout: 10_000 });
  } catch {
    return null;
  }

  const cdp = await page.context().newCDPSession(page);
  await cdp.send("DOM.enable");
  await cdp.send("CSS.enable");
  const tag = `fidelity-${Math.random().toString(36).slice(2)}`;
  await locator.evaluate((el, value) => el.setAttribute("data-fidelity-part", value), tag);
  const tagged = `[data-fidelity-part="${tag}"]`;

  try {
    if (options.force?.length) {
      const id = await nodeId(cdp, tagged);
      if (id) await cdp.send("CSS.forcePseudoState", { nodeId: id, forcedPseudoClasses: options.force });
    }
    await locator.evaluate(settle);
    const read = await locator.evaluate(probe, {
      properties: PROPERTIES,
      pseudoProperties: PSEUDO_PROPERTIES,
      pseudoElement,
    });

    let fonts: string[] = [];
    const textId = pseudoElement
      ? undefined
      : ((await nodeId(cdp, `${tagged}[data-fidelity-text], ${tagged} [data-fidelity-text]`)) ?? (await nodeId(cdp, tagged)));
    if (textId) {
      const { fonts: platform } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId: textId });
      fonts = platform
        .sort((a, b) => b.glyphCount - a.glyphCount || Number(b.isCustomFont) - Number(a.isCustomFont))
        .map((font) => font.familyName);
    }

    const frame = part.frame?.[side] ? page.locator(part.frame[side]).first() : locator;
    const look = async () => (options.marks && !pseudoElement ? await draw(page, cdp, await frame.evaluate(marks), frame) : undefined);
    let painted = await look();
    if (options.screenshot) {
      // A page that is still loading can change between the values and the picture, so both have to agree.
      for (let attempt = 0; attempt < 5; attempt++) {
        await locator.screenshot({ path: options.screenshot, animations: "disabled", caret: "hide" });
        const again = await look();
        const steady = JSON.stringify(again) === JSON.stringify(painted);
        painted = again;
        if (steady) break;
        await page.waitForTimeout(400);
      }
    }
    return { ...read, fonts, ...(painted ? { ground: await frame.evaluate(groundOf), marks: painted } : {}) };
  } finally {
    if (options.force?.length) {
      const id = await nodeId(cdp, tagged).catch(() => undefined);
      if (id) await cdp.send("CSS.forcePseudoState", { nodeId: id, forcedPseudoClasses: [] }).catch(() => {});
    }
    await locator.evaluate((el) => el.removeAttribute("data-fidelity-part")).catch(() => {});
    await page.evaluate(() => {
      for (const el of document.querySelectorAll("[data-fidelity-text]")) el.removeAttribute("data-fidelity-text");
      delete (window as { __fidelity?: Element[] }).__fidelity;
    });
    await cdp.detach().catch(() => {});
  }
}

export async function motion(page: Page, selector: string, trigger: Step[]): Promise<Animation[]> {
  await page.evaluate(startMotion, selector);
  await run(page, trigger);
  await page.waitForTimeout(1200);
  return page.evaluate(stopMotion, selector);
}

export const played = (name: string, frames: Frame[]): Animation => ({
  property: name,
  duration: Math.round(frames.at(-1)?.[0] ?? 0),
  delay: 0,
  easing: "recorded",
  from: `opacity ${frames[0]?.[1]}, scale ${frames[0]?.[2]}`,
  to: `opacity ${frames.at(-1)?.[1]}, scale ${frames.at(-1)?.[2]}`,
  frames,
});

// The part opening and closing, frame by frame, to set against a recording of the live app.
export async function frames(page: Page, selector: string, opening: Step[], closing: Step[] = []): Promise<Animation[]> {
  let best = await playThrough(page, selector, opening, closing);
  // A recording with a hole in it says nothing about the part. It's made again when even one frame is missing, a few times
  // at most, and the take with the smallest hole counts.
  for (let attempt = 1; attempt < 5 && best.stall > 25; attempt++) {
    const take = await playThrough(page, selector, opening, closing);
    if (take.stall < best.stall) best = take;
  }
  return best.animations;
}

// Some popups open in 40ms, which a slow machine draws in a frame or two. Slowed down, every machine draws enough of them.
const SLOW = 0.1;

async function playThrough(page: Page, selector: string, opening: Step[], closing: Step[]) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Animation.enable");
  const animations: Animation[] = [];
  let stall = 0;
  for (const [name, steps] of [["Opening", opening], ["Closing", closing]] as const) {
    if (!steps.length) continue;
    // The steps that put the part away first aren't what's being watched.
    const last = name === "Opening" ? steps.findLastIndex((step) => "wait" in step) + 1 : 0;
    await run(page, steps.slice(0, last));
    await cdp.send("Animation.setPlaybackRate", { playbackRate: SLOW });
    // An opening's timers only hold it back before it moves, so they keep their time.
    if (name === "Closing") await page.evaluate(slowTimers, SLOW);
    await page.evaluate(startFrames, selector);
    await run(page, steps.slice(last));
    if (name === "Closing") await page.waitForFunction(gone, selector, { timeout: 10_000 }).catch(() => {});
    else await page.waitForTimeout(1200);
    await page.waitForFunction(atRest, selector);
    const recorded = await page.evaluate(stopFrames);
    await page.evaluate(slowTimers, 1);
    await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 });
    animations.push(played(name, recorded.frames));
    stall = Math.max(stall, recorded.stall);
  }
  await cdp.detach();
  return { animations, stall };
}

export async function fit(page: Page, selector: string, width: number) {
  const locator = page.locator(selector.replace(/::(before|after)$/, "")).first();
  await locator.waitFor({ state: "visible", timeout: 10_000 }).catch(() => {});
  if (await locator.count()) await locator.evaluate(fitContainer, width);
}

export async function stand(page: Page, selector: string, colour: string) {
  const locator = page.locator(selector).first();
  if (await locator.count()) await locator.evaluate(standOn, colour);
}

export async function borrow(page: Page, selector: string, texts: string[]) {
  const locator = page.locator(selector.replace(/::(before|after)$/, "")).first();
  try {
    await locator.waitFor({ state: "visible", timeout: 10_000 });
  } catch {
    return;
  }
  if (await locator.evaluate(borrowText, texts)) await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
