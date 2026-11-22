import type { StyleTargets } from "../lib/types.ts";

const previews = "https://previews.clerkstage.dev";
const signIn = `${previews}/sign-in`;
const primary = ".cl-formButtonPrimary";
const outline = ".cl-socialButtonsBlockButton__github";
const pricing = `${previews}/pricing-table`;
const members = [{ click: ".cl-navbarButton__members" }, { waitFor: "[role=tab]" }];

export default {
  style: "clerk",
  source: "Clerk's live component previews embedded in clerk.com/docs",
  platform: "web",
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "solid",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=solid&size=sm&children=Continue" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "solid-hover",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=solid&size=sm&children=Continue" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=outline&size=sm&children=GitHub" },
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline-hover",
      reference: { url: signIn },
      replica: { url: "/fixture/button?variant=outline&size=sm&children=GitHub" },
      force: ["hover"],
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: signIn },
      replica: { url: "/fixture/input?placeholder=Enter%20your%20email%20address" },
      parts: [{ name: "Input", reference: "input#identifier-field", replica: ".ui-input" }],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: pricing },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: ".cl-switchIndicator[data-checked=true]", replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: ".cl-switchIndicator[data-checked=true] .cl-switchThumb", replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: pricing, setup: [{ click: ".cl-switchRoot" }, { waitFor: ".cl-switchIndicator[data-checked=false]" }, { wait: 400 }] },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: ".cl-switchIndicator[data-checked=false]", replica: ".ui-switch:not([data-checked])" },
        { name: "Thumb", reference: ".cl-switchIndicator[data-checked=false] .cl-switchThumb", replica: ".ui-switch:not([data-checked]) .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${previews}/organization-profile`, setup: members },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: "[role=tab][aria-selected=true]", replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: "[role=tab][aria-selected=false]", replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      state: "primary",
      reference: { url: `${previews}/user-profile` },
      replica: { url: "/fixture/badge?variant=primary&children=Primary" },
      parts: [{ name: "Badge", reference: ".cl-badge", replica: ".ui-badge" }],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: signIn },
      replica: { url: "/fixture/card?children=Sign%20in" },
      parts: [{ name: "Card", reference: ".cl-cardBox", replica: ".ui-card", ignore: ["height"] }],
    },
  ],
} satisfies StyleTargets;
