import type { Step, StyleTargets } from "../lib/types.ts";

const site = "https://kumo-ui.com/components";
const demo = (section: string) => `[data-vr-section="${section}"]`;
const page = (slug: string, ...setup: Step[]) => ({ url: `${site}/${slug}`, setup: [{ goto: `${site}/${slug}` }, { wait: 600 }, ...setup] });
const reveal = (section: string): Step[] => [
  { evaluate: `document.querySelector('${demo(section)}').scrollIntoView({ block: "center" })` },
  { wait: 600 },
];
const text = ["color", "font-size", "font-weight", "line-height", "letter-spacing", "font-feature-settings"];
const padding = ["padding-top", "padding-right", "padding-bottom", "padding-left"];

const secondary = `${demo("variant-secondary")} button[data-kumo-component=Button]`;
const ghost = `${demo("variant-ghost")} button[data-kumo-component=Button]`;
const tabs = `${demo("tabs-segmented")} [role=tablist]`;
const card = `${demo("layer-card-basic")} astro-island > div`;

export default {
  style: "kumo",
  source: "Kumo UI docs at kumo-ui.com",
  platform: "web",
  login: "https://dash.cloudflare.com/login",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
    {
      slug: "button",
      state: "secondary",
      reference: page("button"),
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Secondary" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: page("button"),
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Secondary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: page("button"),
      replica: { url: "/fixture/button?variant=ghost&size=base&children=Ghost" },
      force: ["hover"],
      parts: [{ name: "Button", reference: ghost, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: page("input"),
      replica: { url: "/fixture/input?size=base&placeholder=Search..." },
      parts: [{ name: "Input", reference: `${demo("input-bare")} input`, replica: ".ui-input" }],
    },
    {
      slug: "switch",
      state: "off",
      reference: page("switch"),
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: `${demo("switch-off")} [role=switch]`, replica: ".ui-switch" },
        { name: "Thumb", reference: `${demo("switch-off")} [role=switch] > div`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: page("switch"),
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${demo("switch-on")} [role=switch]`, replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: `${demo("switch-on")} [role=switch] > div`, replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "segmented",
      reference: page("tabs", ...reveal("tabs-segmented")),
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: tabs, replica: ".ui-tabs-list", ignore: ["box-shadow"] },
        {
          name: "Ring",
          reference: `${demo("tabs-segmented")} div:has(> [role=tablist])`,
          replica: ".ui-tabs-list",
          ignore: ["background-color", ...padding],
        },
        { name: "Tab", reference: `${tabs} > [role=tab]:not([data-active])`, replica: ".ui-tabs-tab:not([data-active])" },
        { name: "Active", reference: `${tabs} > [role=tab][data-active]`, replica: ".ui-tabs-tab[data-active]", ignore: ["background-color", "box-shadow"] },
        {
          name: "Indicator",
          reference: `${tabs} > [role=presentation]`,
          replica: ".ui-tabs-tab[data-active]",
          ignore: [...text, ...padding, "transition"],
        },
      ],
    },
    {
      slug: "badge",
      state: "primary",
      reference: page("badge"),
      replica: { url: "/fixture/badge?variant=primary&children=Primary" },
      parts: [{ name: "Badge", reference: `${demo("badge-semantic-variants")} span[data-kumo-component=Badge]:text-is("Primary")`, replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "secondary",
      reference: page("badge"),
      replica: { url: "/fixture/badge?variant=secondary&children=Secondary" },
      parts: [{ name: "Badge", reference: `${demo("badge-semantic-variants")} span[data-kumo-component=Badge]:text-is("Secondary")`, replica: ".ui-badge" }],
    },
    {
      slug: "card",
      state: "layer",
      reference: page("layer-card", ...reveal("layer-card-basic")),
      parts: [
        { name: "Card", reference: card, replica: ".ui-card:has(> .ui-card-content)", ignore: ["height"] },
        { name: "Secondary", reference: `${card} > div:first-child`, replica: ".ui-card-title", ignore: ["height", "background-color", ...padding] },
        { name: "Primary", reference: `${card} > div:nth-child(2)`, replica: ".ui-card-content", ignore: ["height"] },
      ],
    },
  ],
} satisfies StyleTargets;
