import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";
import type { Theme } from "./types.ts";

type Saved = { url: string; at: string; html: string; css: { media?: string; text: string }[] };

const folder = path.resolve(import.meta.dirname, "../../.match/fidelity/pages");
export const savedFile = (style: string, name: string, theme: Theme) => path.join(folder, style, `${name}-${theme}.json`);
export const hasSaved = (style: string, name: string, theme: Theme) => existsSync(savedFile(style, name, theme));

// Reopens a page saved from a signed-in app: its markup and stylesheets, with scroll, typed values, focus and open layers put back. Its scripts are gone, so it stays in the state it was saved in.
export async function openSaved(page: Page, style: string, name: string, theme: Theme) {
  const saved: Saved = JSON.parse(readFileSync(savedFile(style, name, theme), "utf8"));
  const url = new URL(`/__saved/${name}`, saved.url).href;
  const sheets = saved.css.map(({ media, text }) => `<style${media ? ` media="${media}"` : ""}>${text.replace(/<\/style/gi, "<\\/style")}</style>`).join("\n");
  const body = `<!doctype html>${saved.html.replace("</head>", () => `${sheets}</head>`)}`;
  await page.route(url, (route) => route.fulfill({ contentType: "text/html; charset=utf-8", body }));
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => {
    const all = (name: string) => document.querySelectorAll<HTMLElement>(`[data-snap-${name}]`);
    for (const el of all("value")) {
      const field = el as HTMLInputElement;
      field.value = el.dataset.snapValue ?? "";
      if ("snapChecked" in el.dataset) field.checked = true;
    }
    for (const el of all("modal")) {
      el.removeAttribute("open");
      (el as HTMLDialogElement).showModal();
    }
    for (const el of all("popover")) el.showPopover();
    for (const el of all("scroll")) {
      const [left, top] = (el.dataset.snapScroll ?? "").split(",").map(Number);
      el.scrollTo({ left, top, behavior: "instant" });
    }
    const focused = all("focus")[0];
    focused?.focus({ preventScroll: true, focusVisible: focused.dataset.snapFocus === "visible" } as FocusOptions);
    for (const el of document.querySelectorAll("*")) for (const { name } of [...el.attributes]) if (name.startsWith("data-snap")) el.removeAttribute(name);
  });
  return saved;
}
