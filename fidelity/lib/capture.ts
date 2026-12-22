import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";
import { borrow, fingerprint, fit, frames, motion, open, played, run, stand, type Side } from "./fingerprint.ts";
import { inlineSprites } from "./probe.ts";
import { openSaved } from "./saved.ts";
import type { Capture, Frame, StyleTargets, Target, Theme } from "./types.ts";

export const root = path.resolve(import.meta.dirname, "../..");
export const referencesDir = process.env.FIDELITY_REFERENCES ? path.resolve(process.env.FIDELITY_REFERENCES) : path.join(root, "fidelity/references");
export const matchDir = path.join(root, ".match");
export const resultsDir = path.join(matchDir, "fidelity/results");

export const themesOf = (target: Target): Theme[] => target.themes ?? ["light", "dark"];
export const fileOf = (target: Target, theme: Theme) => `${target.state}-${theme}`;
export const referenceFile = (style: string, target: Target, theme: Theme, ext: "json" | "png") =>
  path.join(referencesDir, style, target.slug, `${fileOf(target, theme)}.${ext}`);

// Both sides have to draw at the same scale, or their borders round differently.
export const launchOptions = (config: StyleTargets) => (config.trueScale ? { args: ["--force-device-scale-factor=2"] } : {});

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

const recording = (style: string, name: string) => {
  const file = path.join(root, "fidelity/motion", `${style}.json`);
  const recorded: Record<string, { open?: Frame[]; close?: Frame[] }> = JSON.parse(readFileSync(file, "utf8"));
  if (!recorded[name]) throw new Error(`No recording called "${name}" in ${file}`);
  const { open, close } = recorded[name];
  return [...(open ? [played("Opening", open)] : []), ...(close ? [played("Closing", close)] : [])];
};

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

  const saved = side === "reference" && spec.page ? await openSaved(page, config.style, spec.page, theme) : undefined;
  if (url && !saved) await open(page, side === "replica" ? `/${config.style}${url.startsWith("/") ? url : `/${url}`}` : url);
  if (side === "replica") {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
  } else if (config.theme.mode === "steps" && !saved) {
    await run(page, config.theme[theme]);
  }
  await page.evaluate(() => document.fonts.ready);
  await run(page, spec.setup);
  await page.evaluate(inlineSprites);

  const lead = target.parts[0];
  const texts = reference?.parts[lead.name]?.marks?.filter((mark) => mark.kind === "text").map((mark) => mark.text ?? "");
  const borrowed = side === "replica" && texts && !target.keepText ? await borrow(page, lead.frame?.replica ?? lead.replica, texts) : undefined;

  const { box, ground } = reference?.parts[lead.name] ?? {};
  if (side === "replica" && ground) await stand(page, lead.frame?.replica ?? lead.replica, ground);
  if (side === "replica" && box && reference?.parts[lead.name]?.marks && !lead.compareWidth) await fit(page, lead.replica, box.width);
  // Resizing or rewording can slide the component out from under the pointer.
  const pointer = spec.setup?.findLastIndex((step) => "hover" in step || "mouse" in step || "click" in step) ?? -1;
  if (side === "replica" && spec.setup?.[pointer] && "hover" in spec.setup[pointer]) await run(page, spec.setup.slice(pointer));

  mkdirSync(path.dirname(screenshot), { recursive: true });
  const parts: Capture["parts"] = {};
  for (const [index, part] of target.parts.entries()) {
    parts[part.name] = await fingerprint(page, part, side, {
      force: index === 0 ? target.force : undefined,
      screenshot: index === 0 ? screenshot : undefined,
      marks: index === 0,
    });
  }

  // A machine without the app's fonts draws text in its own, and every width and height measured from it is wrong.
  const fallback = side === "reference" && Object.values(parts).find((part) => /^(DejaVu|Liberation|Noto Sans$|Nimbus)/.test(part?.fonts[0] ?? ""));
  if (fallback) throw new Error(`text drew in ${fallback.fonts[0]}, a fallback font. Capture this reference on a Mac.`);

  let animations: Capture["motion"];
  // A saved page has no scripts left to animate it, so its motion comes from a recording of the live app, or from steps where the stylesheet alone moves it.
  if (target.motion?.recorded) {
    const part = target.parts.find(({ name }) => name === target.motion?.part);
    if (side === "reference") animations = recording(config.style, target.motion.recorded);
    else if (part) animations = await frames(page, part.replica, target.motion.replica, target.motion.close);
  } else if (target.motion && (!saved || target.motion.reference.length)) {
    const part = target.parts.find(({ name }) => name === target.motion?.part);
    if (part) animations = await motion(page, part[side].replace(/::(before|after)$/, ""), target.motion[side]);
  }

  return {
    style: config.style,
    slug: target.slug,
    state: target.state,
    theme,
    source: side === "reference" ? (url ?? config.source) : page.url(),
    capturedAt: saved?.at ?? new Date().toISOString(),
    parts,
    ...(animations ? { motion: animations } : {}),
    ...(borrowed ? { borrowed } : {}),
  };
}
