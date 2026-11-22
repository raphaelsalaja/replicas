import type { StyleTargets } from "../lib/types.ts";

const site = "https://design.interfere.com";
const button = (variant: string, text: string) => `main button[data-variant="${variant}"]:has(> span:text-is("${text}"))`;
const badge = (text: string) => `main span:has(> span:text-is("${text}"))`;
const tabsList = "main [data-slot=tabs-list]";
const ring = ["box-shadow"];
const padded = ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"];

export default {
  style: "interfere",
  source: "Interfere design system",
  platform: "web",
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "primary",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Primary" },
      parts: [{ name: "Button", reference: button("primary", "Primary"), replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Primary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: button("primary", "Primary"), replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Secondary" },
      parts: [{ name: "Button", reference: button("secondary", "Secondary"), replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Secondary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: button("secondary", "Secondary"), replica: ".ui-button" }],
    },
    {
      slug: "badge",
      state: "default",
      reference: { url: `${site}/badge` },
      replica: { url: "/fixture/badge?children=Default" },
      parts: [{ name: "Badge", reference: badge("Default"), replica: ".ui-badge" }],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: `${site}/switch` },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: "#notifications", replica: ".ui-switch" },
        { name: "Thumb", reference: "#notifications > [data-slot=switch-thumb]", replica: ".ui-switch-thumb", ignore: ring },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: `${site}/switch` },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: "#marketing", replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: "#marketing > [data-slot=switch-thumb]", replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: ring },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${site}/tabs` },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: tabsList, replica: ".ui-tabs-list" },
        { name: "Indicator", reference: `${tabsList} > [data-slot=tabs-indicator]::after`, replica: ".ui-tabs-tab[data-active]::after" },
        { name: "Tab", reference: `${tabsList} > [role=tab]:not([data-active])`, replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${site}/input` },
      replica: { url: "/fixture/input?size=md&placeholder=Medium" },
      parts: [{ name: "Input", reference: "main [data-slot=input-group][data-size=md]", replica: ".ui-input" }],
    },
    {
      slug: "card",
      state: "subtle",
      reference: { url: `${site}/card` },
      replica: { url: "/fixture/card" },
      parts: [{ name: "Card", reference: "main [data-slot=card]", replica: ".ui-card", ignore: padded }],
    },
  ],
} satisfies StyleTargets;
