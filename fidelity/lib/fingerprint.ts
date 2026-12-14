import type { CDPSession, Page } from "@playwright/test";
import { borrowText, marks, PROPERTIES, PSEUDO_PROPERTIES, probe, settle, startMotion, stopMotion } from "./probe.ts";
import type { Animation, Fingerprint, Part, PseudoState, Step } from "./types.ts";

const expand = (value: string) =>
  value.replace(/\$([A-Z][A-Z0-9_]*)/g, (match, name: string) => {
    const env = process.env[name];
    if (env === undefined) throw new Error(`${match} is used by a target but not set in the environment`);
    return env;
  });

export async function run(page: Page, steps: Step[] = []) {
  for (const step of steps) {
    if ("goto" in step) await page.goto(expand(step.goto), { waitUntil: "domcontentloaded" });
    else if ("click" in step) await page.locator(step.click).first().click();
    else if ("hover" in step) await page.locator(step.hover).first().hover();
    else if ("mouse" in step) await page.mouse.move(...step.mouse);
    else if ("focus" in step) await page.locator(step.focus).first().focus();
    else if ("tabTo" in step) await tabTo(page, step.tabTo);
    else if ("press" in step) await page.keyboard.press(step.press);
    else if ("wait" in step) await page.waitForTimeout(step.wait);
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

async function nodeId(cdp: CDPSession, selector: string) {
  const { root } = await cdp.send("DOM.getDocument", { depth: -1, pierce: true });
  const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector });
  return nodeId || undefined;
}

export type Side = "reference" | "replica";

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

    const painted = options.marks && !pseudoElement ? await locator.evaluate(marks) : undefined;
    if (options.screenshot) await locator.screenshot({ path: options.screenshot, animations: "disabled", caret: "hide" });
    return { ...read, fonts, ...(painted ? { marks: painted } : {}) };
  } finally {
    if (options.force?.length) {
      const id = await nodeId(cdp, tagged).catch(() => undefined);
      if (id) await cdp.send("CSS.forcePseudoState", { nodeId: id, forcedPseudoClasses: [] }).catch(() => {});
    }
    await locator.evaluate((el) => el.removeAttribute("data-fidelity-part")).catch(() => {});
    await page.evaluate(() => {
      for (const el of document.querySelectorAll("[data-fidelity-text]")) el.removeAttribute("data-fidelity-text");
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

export async function borrow(page: Page, selector: string, texts: string[]) {
  const locator = page.locator(selector.replace(/::(before|after)$/, "")).first();
  try {
    await locator.waitFor({ state: "visible", timeout: 10_000 });
  } catch {
    return undefined;
  }
  const result = await locator.evaluate(borrowText, texts);
  if (result.borrowed) await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  return result;
}
