import type { Step, StyleTargets } from "../lib/types.ts";

const geist = "https://vercel.com/geist";
const primary = ":nth-match(section:has(#sizes) [data-geist-button], 2)";
const types = "section:has(#all-types-and-sizes-in-comparison) [data-geist-button]";
const secondary = `:nth-match(${types}, 9)`;
const tertiary = `:nth-match(${types}, 10)`;
const gutter = ["padding-left", "padding-right"];
const input = 'section:has(#default) input[data-geist-input][placeholder="Default"]';
const frame = 'section:has(#default) [data-geist-input-wrapper]:has(input[placeholder="Default"])';
const off = 'section:has(#default) label[aria-label="Enable Firewall"]:has(input:not(:checked)) > span';
const on = 'section:has(#default) label[aria-label="Enable Firewall"]:has(input:checked) > span';
const tabs = "section:has(#default) [data-geist-tabs]";
const hover = (selector: string): Step[] => [{ hover: selector }, { wait: 400 }];
const badge = (text: string) => `section:has(#variants) div:has(> span:text-is("${text}"))`;

export default {
  style: "geist",
  source: "Geist on vercel.com/geist",
  platform: "web",
  login: "https://vercel.com/login",
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "default",
      reference: { url: `${geist}/button` },
      replica: { url: "/fixture/button?variant=default&size=medium&children=Upload" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "default-hover",
      reference: { url: `${geist}/button`, setup: hover(primary) },
      replica: { url: "/fixture/button?variant=default&size=medium&children=Upload", setup: hover(".ui-button") },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: `${geist}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=medium&children=Upload" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: `${geist}/button`, setup: hover(secondary) },
      replica: { url: "/fixture/button?variant=secondary&size=medium&children=Upload", setup: hover(".ui-button") },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "tertiary-hover",
      reference: { url: `${geist}/button`, setup: hover(tertiary) },
      replica: { url: "/fixture/button?variant=tertiary&size=medium&children=Upload", setup: hover(".ui-button") },
      parts: [{ name: "Button", reference: tertiary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${geist}/input` },
      replica: { url: "/fixture/input?size=medium&placeholder=Default" },
      parts: [
        { name: "Input", reference: input, replica: ".ui-input", ignore: ["box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "transition"] },
        { name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-left", "padding-right", "background-color", "color"] },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: `${geist}/toggle` },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: off, replica: ".ui-switch" },
        { name: "Thumb", reference: `${off} > div`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: `${geist}/toggle` },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: on, replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: `${on} > div`, replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${geist}/tabs` },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: `${tabs} [role=tab][aria-selected=true]`, replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: `${tabs} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      state: "blue-subtle",
      reference: { url: `${geist}/badge` },
      replica: { url: "/fixture/badge?variant=blue-subtle&children=blue-subtle" },
      parts: [{ name: "Badge", reference: badge("blue-subtle"), replica: ".ui-badge" }],
    },
  ],
} satisfies StyleTargets;
