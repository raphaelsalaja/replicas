import type { Step, StyleTargets } from "../lib/types.ts";

const pro = "https://pro.aave.com";
const preferences = `${pro}/preferences`;
const watch = `${pro}/watch-address`;
const primary = 'button[data-variant=primary][data-size=md]:has-text("Get Started"):visible';
const secondary = 'button[data-variant=secondary][data-size=md]:has-text("Deny All")';
const quaternary = 'button[aria-label^="Date Format"] [data-variant=quaternary][data-size=md]';
const tertiary = '[role=dialog] button[data-variant=tertiary][data-size=xl]:has-text("Cancel")';
const wallet = "[role=dialog] input[name=name]";
const toggle = "button[role=switch]";
const card = "section > div > div:has(#analytics)";
const consent: Step[] = [{ click: secondary }, { wait: 600 }];
const dialog: Step[] = [{ click: 'button:has-text("Add Address"):visible' }, { waitFor: wallet }, { wait: 600 }];
const inherited = ["color", "font-size", "font-weight", "line-height"];
const gutter = ["padding-left", "padding-right"];
const frame = ["box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "transition"];

export default {
  style: "aave",
  source: "Aave Pro at pro.aave.com",
  platform: "web",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
    {
      slug: "button",
      state: "primary",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Get%20Started" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Get%20Started" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Deny%20All" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Deny%20All" },
      force: ["hover"],
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "quaternary",
      reference: { url: preferences },
      replica: { url: "/fixture/button?variant=quaternary&size=md&children=November%2022%2C%202026" },
      parts: [{ name: "Button", reference: quaternary, replica: ".ui-button", ignore: ["padding-right"] }],
    },
    {
      slug: "button",
      state: "tertiary-xl",
      reference: { url: watch, setup: dialog },
      replica: { url: "/fixture/button?variant=tertiary&size=xl&children=Cancel" },
      parts: [{ name: "Button", reference: tertiary, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: watch, setup: dialog },
      replica: { url: "/fixture/input?size=lg&placeholder=Wallet%20Name" },
      parts: [
        { name: "Input", reference: wallet, replica: ".ui-input", ignore: [...frame, ...gutter] },
        { name: "Frame", reference: "[role=dialog] div:has(> div > input[name=name])", replica: ".ui-input", ignore: gutter },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: preferences, setup: consent },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: preferences, setup: [...consent, { click: toggle }, { wait: 600 }] },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${toggle}[aria-checked=true]`, replica: ".ui-switch[data-checked]", ignore: inherited },
        { name: "Thumb", reference: `${toggle}[aria-checked=true]::after`, replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: preferences, setup: consent },
      parts: [{ name: "Card", reference: card, replica: ".ui-card", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"] }],
    },
  ],
} satisfies StyleTargets;
