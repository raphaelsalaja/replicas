import type { Step, StyleTargets } from "../lib/types.ts";

const login = "https://app.mintlify.com/login";
const docs = "https://www.mintlify.com/docs/components";
const secondary = 'button[data-component-item=button][data-variant=secondary]:has-text("Continue with Google")';
const primary = 'button[data-component-item=button][data-variant=primary][type=submit]';
const email = "input[data-component-item=input-control][type=email]";
const frame = `[data-component-item=input-group]:has(> ${email})`;
const type = (selector: string, text: string): Step[] => [{ click: selector }, ...text.split("").map((press) => ({ press }))];
const fill: Step[] = [...type(email, "a@b.co"), ...type("input[type=password]", "password"), { wait: 300 }];
const blur: Step[] = [{ evaluate: "document.activeElement.blur()" }, { wait: 300 }];
const tabs = "ul[role=tablist][data-component-part=tabs-list]";
const badge = (color: string) =>
  `span[data-badge][data-color=${color}][data-size=md][data-shape=rounded][data-stroke=false][data-disabled=false]`;
const card = 'div.card:has(> [data-component-part=card-content-container] [data-component-part=card-title]:text-is("Card title"))';

export default {
  style: "mintlify",
  source: "Mintlify dashboard login and the Mintlify docs at mintlify.com/docs",
  platform: "web",
  login: "https://app.mintlify.com/login",
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "secondary",
      reference: { url: login },
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Continue%20with%20email" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: login },
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Continue%20with%20email" },
      force: ["hover"],
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary",
      reference: { url: login, setup: fill },
      replica: { url: "/fixture/button?variant=primary&size=base&children=Continue" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: login, setup: fill },
      replica: { url: "/fixture/button?variant=primary&size=base&children=Continue" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/input?size=base&placeholder=name%40email.com" },
      parts: [
        { name: "Input", reference: email, replica: ".ui-input", ignore: ["background-color", "box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"] },
        { name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "color", "font-size", "line-height", "letter-spacing"] },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${docs}/tabs` },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: tabs, replica: ".ui-tabs-list" },
        { name: "Active", reference: `${tabs} [data-component-part=tab-button][data-active=true]`, replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: `${tabs} [data-component-part=tab-button][data-active=false]`, replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      state: "gray",
      reference: { url: `${docs}/badge` },
      replica: { url: "/fixture/badge?variant=gray&size=md&children=Badge" },
      parts: [{ name: "Badge", reference: badge("gray"), replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "blue",
      reference: { url: `${docs}/badge` },
      replica: { url: "/fixture/badge?variant=blue&size=md&children=Badge" },
      parts: [{ name: "Badge", reference: badge("blue"), replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "surface",
      reference: { url: `${docs}/badge` },
      replica: { url: "/fixture/badge?variant=surface&size=md&children=Badge" },
      parts: [{ name: "Badge", reference: badge("surface"), replica: ".ui-badge" }],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: `${docs}/cards` },
      replica: { url: "/fixture/card?children=Card%20title" },
      parts: [
        { name: "Card", reference: card, replica: ".ui-card", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap"] },
        { name: "Title", reference: `${card} [data-component-part=card-title]`, replica: ".ui-card-title" },
        { name: "Description", reference: `${card} [data-component-part=card-content]`, replica: ".ui-card-description", ignore: ["height"] },
      ],
    },
  ],
} satisfies StyleTargets;
