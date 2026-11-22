import type { StyleTargets } from "../lib/types.ts";

const search = 'button[aria-label="Search"][data-variant="ghost"][data-size="md"]';
const mode = 'button[aria-label^="Switch mode"][data-variant="ghost"][data-size="lg"]';
const themes = ["light" as const];
const gutter = ["padding-left", "padding-right"];

export default {
  style: "codex",
  source: "Codex for Mac",
  platform: "desktop",
  theme: { mode: "media" },
  desktop: {
    app: "Codex",
    executable: "/Applications/ChatGPT.app/Contents/MacOS/ChatGPT",
    page: "index.html",
  },
  targets: [
    {
      slug: "button",
      themes,
      state: "ghost-icon",
      reference: { setup: [{ waitFor: search }] },
      replica: { url: "/fixture/button?variant=ghost&size=small&iconOnly=true&aria-label=Search&children=%E2%8C%95" },
      parts: [{ name: "Button", reference: search, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "ghost-icon-hover",
      reference: { setup: [{ waitFor: search }] },
      replica: { url: "/fixture/button?variant=ghost&size=small&iconOnly=true&aria-label=Search&children=%E2%8C%95" },
      force: ["hover"],
      parts: [{ name: "Button", reference: search, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "ghost",
      reference: { setup: [{ waitFor: mode }] },
      replica: { url: "/fixture/button?variant=ghost&size=medium&children=Codex" },
      parts: [{ name: "Button", reference: mode, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      themes,
      state: "ghost-hover",
      reference: { setup: [{ waitFor: mode }] },
      replica: { url: "/fixture/button?variant=ghost&size=medium&children=Codex" },
      force: ["hover"],
      parts: [{ name: "Button", reference: mode, replica: ".ui-button", ignore: gutter }],
    },
  ],
} satisfies StyleTargets;
