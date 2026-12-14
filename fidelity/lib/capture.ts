import { mkdirSync } from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";
import { borrow, fingerprint, motion, open, run, type Side } from "./fingerprint.ts";
import type { Capture, StyleTargets, Target, Theme } from "./types.ts";

export const root = path.resolve(import.meta.dirname, "../..");
export const referencesDir = process.env.FIDELITY_REFERENCES ? path.resolve(process.env.FIDELITY_REFERENCES) : path.join(root, "fidelity/references");
export const matchDir = path.join(root, ".match");
export const resultsDir = path.join(matchDir, "fidelity/results");

export const themesOf = (target: Target): Theme[] => target.themes ?? ["light", "dark"];
export const fileOf = (target: Target, theme: Theme) => `${target.state}-${theme}`;
export const referenceFile = (style: string, target: Target, theme: Theme, ext: "json" | "png") =>
  path.join(referencesDir, style, target.slug, `${fileOf(target, theme)}.${ext}`);

export async function applyTheme(page: Page, config: StyleTargets, theme: Theme, side: Side) {
  await page.emulateMedia({ colorScheme: theme });
  if (side === "replica") {
    await page.context().addInitScript((value) => {
      document.cookie = `theme=${value}; path=/`;
    }, theme);
    return;
  }
  if (config.theme.mode === "storage") {
    const { key } = config.theme;
    const value = config.theme[theme];
    await page.context().addInitScript(([k, v]) => localStorage.setItem(k, v), [key, value] as const);
  }
}

export async function captureSide(
  page: Page,
  config: StyleTargets,
  target: Target,
  theme: Theme,
  side: Side,
  screenshot: string,
  reference?: Capture,
): Promise<Capture> {
  const spec = side === "reference" ? target.reference : (target.replica ?? {});
  const url = side === "reference" ? spec.url : (spec.url ?? `/fixture/${target.slug}?page`);

  if (url) await open(page, side === "replica" ? `/${config.style}${url.startsWith("/") ? url : `/${url}`}` : url);
  if (side === "replica") {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
  } else if (config.theme.mode === "steps") {
    await run(page, config.theme[theme]);
  }
  await page.evaluate(() => document.fonts.ready);
  await run(page, spec.setup);

  const lead = target.parts[0];
  const texts = reference?.parts[lead.name]?.marks?.filter((mark) => mark.kind === "text").map((mark) => mark.text ?? "");
  const borrowed = side === "replica" && texts && !target.keepText ? await borrow(page, lead.replica, texts) : undefined;

  mkdirSync(path.dirname(screenshot), { recursive: true });
  const parts: Capture["parts"] = {};
  for (const [index, part] of target.parts.entries()) {
    parts[part.name] = await fingerprint(page, part, side, {
      force: index === 0 ? target.force : undefined,
      screenshot: index === 0 ? screenshot : undefined,
      marks: index === 0,
    });
  }

  let animations: Capture["motion"];
  if (target.motion) {
    const part = target.parts.find(({ name }) => name === target.motion?.part);
    if (part) animations = await motion(page, part[side].replace(/::(before|after)$/, ""), target.motion[side]);
  }

  return {
    style: config.style,
    slug: target.slug,
    state: target.state,
    theme,
    source: side === "reference" ? (url ?? config.source) : page.url(),
    capturedAt: new Date().toISOString(),
    parts,
    ...(animations ? { motion: animations } : {}),
    ...(borrowed ? { borrowed } : {}),
  };
}
