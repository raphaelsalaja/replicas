import type { StyleTargets } from "../lib/types.ts";

const primary = 'button.ui-button[data-variant="primary"][data-size="xl"]';
const secondary = 'button.ui-button[data-variant="secondary"][data-size="xl"]';
const themes = ["light" as const];
const ignore = ["transition"];

export default {
  style: "cursor",
  source: "Cursor for Mac",
  platform: "desktop",
  theme: { mode: "media" },
  desktop: {
    app: "Cursor",
    executable: "/Applications/Cursor.app/Contents/MacOS/Cursor",
    args: ["--extensions-dir=$PROFILE/extensions"],
    page: "workbench",
  },
  targets: [
    {
      slug: "button",
      themes,
      state: "primary-xl",
      reference: { setup: [{ waitFor: primary }] },
      replica: { url: "/fixture/button?variant=primary&size=xl&children=Log%20In" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore }],
    },
    {
      slug: "button",
      themes,
      state: "primary-xl-hover",
      reference: { setup: [{ waitFor: primary }] },
      replica: { url: "/fixture/button?variant=primary&size=xl&children=Log%20In" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore }],
    },
    {
      slug: "button",
      themes,
      state: "secondary-xl",
      reference: { setup: [{ waitFor: secondary }] },
      replica: { url: "/fixture/button?variant=secondary&size=xl&children=Sign%20Up" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore }],
    },
    {
      slug: "button",
      themes,
      state: "secondary-xl-hover",
      reference: { setup: [{ waitFor: secondary }] },
      replica: { url: "/fixture/button?variant=secondary&size=xl&children=Sign%20Up" },
      force: ["hover"],
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore }],
    },
    {
      slug: "button",
      themes,
      state: "primary-xl-focus-visible",
      reference: { setup: [{ waitFor: primary }, { tabTo: primary }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=primary&size=xl&children=Log%20In", setup: [{ tabTo: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore }],
    },
    {
      slug: "button",
      themes,
      state: "secondary-xl-focus-visible",
      reference: { setup: [{ waitFor: secondary }, { tabTo: secondary }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=secondary&size=xl&children=Sign%20Up", setup: [{ tabTo: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore }],
    },
  ],
} satisfies StyleTargets;
