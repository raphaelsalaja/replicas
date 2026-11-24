import type { StyleTargets } from "../lib/types.ts";

const docs = "https://palermo.tryprofound.com/docs";
const variant = (label: string) => `[data-component-preview] button:not([disabled]):has-text("${label}")`;
const gutter = ["padding-left", "padding-right"];
const text = ["font-size", "font-weight", "line-height"];
const box = [
  "height",
  "min-height",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  ...["top", "right", "bottom", "left"].flatMap((side) => [`border-${side}-width`, `border-${side}-style`, `border-${side}-color`]),
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-right-radius",
  "border-bottom-left-radius",
  "background-color",
  "box-shadow",
];
const offSwitch = 'button[role=switch][title="Weekly email digest"]';
const onSwitch = 'button[role=switch][title="Slack alerts"]';
const brand = 'input[placeholder="Acme"]';
const badge = '[data-component-preview] div:has(> span:text-is("default"))';
const card = '[data-component-preview] div:has(> h3:text-is("Share of voice"))';
const review = '[role=tablist][aria-label="Review"]';

export default {
  style: "palermo",
  source: "Palermo design system docs",
  platform: "web",
  login: "https://app.tryprofound.com",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
    {
      slug: "button",
      state: "primary",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=primary&size=regular&children=Primary" },
      parts: [{ name: "Button", reference: variant("Primary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=primary&size=regular&children=Primary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: variant("Primary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=regular&children=Secondary" },
      parts: [{ name: "Button", reference: variant("Secondary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=regular&children=Secondary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: variant("Secondary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=ghost&size=regular&children=Ghost" },
      force: ["hover"],
      parts: [{ name: "Button", reference: variant("Ghost"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${docs}/input` },
      replica: { url: "/fixture/input?placeholder=Acme" },
      parts: [
        { name: "Field", reference: `div:has(> ${brand})`, replica: ".ui-input", ignore: gutter },
        { name: "Text", reference: brand, replica: ".ui-input", ignore: box },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: `${docs}/switch` },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: offSwitch, replica: ".ui-switch", ignore: ["transition"] },
        { name: "Thumb", reference: `${offSwitch} [data-slot=switch-thumb]`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: `${docs}/switch` },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: onSwitch, replica: ".ui-switch[data-checked]", ignore: ["transition"] },
        { name: "Thumb", reference: `${onSwitch} [data-slot=switch-thumb]`, replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${docs}/tabs` },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: review, replica: ".ui-tabs-list" },
        { name: "Active", reference: `${review} [role=tab][data-state=active]`, replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: `${review} [role=tab][data-state=inactive]`, replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      state: "default",
      reference: { url: `${docs}/badge` },
      replica: { url: "/fixture/badge?children=default" },
      parts: [
        { name: "Badge", reference: badge, replica: ".ui-badge", ignore: text },
        { name: "Label", reference: `${badge} > span`, replica: ".ui-badge", ignore: box },
      ],
    },
    {
      slug: "card",
      state: "primary",
      reference: { url: `${docs}/card` },
      replica: { url: "/fixture/card?variant=primary" },
      parts: [
        { name: "Card", reference: card, replica: ".ui-card", ignore: ["height"] },
        { name: "Title", reference: `${card} > h3`, replica: ".ui-card-title" },
        { name: "Description", reference: `${card} > p`, replica: ".ui-card-description", ignore: ["height"] },
      ],
    },
  ],
} satisfies StyleTargets;
