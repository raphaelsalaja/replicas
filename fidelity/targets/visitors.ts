import type { Step, StyleTargets } from "../lib/types.ts";

const site = "https://visitors.now";
const demo = `${site}/s/godly.website`;
const settle: Step[] = [{ wait: 1500 }];
const page = (url: string, ...setup: Step[]) => ({ url, setup: [...settle, ...setup] });
const blur: Step = { evaluate: "document.activeElement && document.activeElement.blur()" };
const reveal = (selector: string): Step[] => [
  { evaluate: `document.querySelector('${selector}')?.scrollIntoView({ block: "center" })` },
  { wait: 400 },
];

const today = 'button[data-slot=dropdown-menu-trigger]:has-text("Today")';
const trial = 'button[data-slot=button]:has-text("Start 14 day free trial")';
const realtime = 'button[data-slot=button]:has-text("Realtime")';
const performance = 'button[data-slot=button]:has-text("Performance")';
const pagesCard = "[data-slot=card] >> nth=2";
const menuPopup = "[data-slot=dropdown-menu-content]";
const callSite = ["padding-right", "column-gap", "row-gap"];

export default {
  style: "visitors",
  source: "Visitors public demo dashboard at visitors.now/s/godly.website, plus the homepage and login page",
  platform: "web",
  login: "https://visitors.now/login",
  auth: false,
  theme: {
    mode: "steps",
    light: [],
    dark: [{ evaluate: "document.documentElement.classList.add('dark')" }, { wait: 700 }],
  },
  targets: [
    {
      slug: "button",
      state: "surface",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=surface&size=sm&children=Today" },
      parts: [{ name: "Button", reference: today, replica: ".ui-button", ignore: ["column-gap", "row-gap"] }],
    },
    {
      slug: "button",
      state: "surface-hover",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=surface&size=sm&children=Today" },
      force: ["hover"],
      parts: [{ name: "Button", reference: today, replica: ".ui-button", ignore: ["column-gap", "row-gap"] }],
    },
    {
      slug: "button",
      state: "primary",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=primary&size=sm&children=Start%20trial" },
      parts: [{ name: "Button", reference: trial, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-xs",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=ghost&size=xs&children=Realtime" },
      parts: [{ name: "Button", reference: realtime, replica: ".ui-button", ignore: callSite }],
    },
    {
      slug: "button",
      state: "ghost-xs-hover",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=ghost&size=xs&children=Realtime" },
      force: ["hover"],
      parts: [{ name: "Button", reference: realtime, replica: ".ui-button", ignore: callSite }],
    },
    {
      slug: "button",
      state: "ghost-xs-disabled",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=ghost&size=xs&disabled=true&children=Performance" },
      parts: [{ name: "Button", reference: performance, replica: ".ui-button", ignore: callSite }],
    },
    {
      slug: "button",
      state: "primary-disabled",
      reference: page(`${site}/login`, blur),
      replica: { url: "/fixture/button?variant=primary&size=default&disabled=true&children=Continue%20with%20email" },
      parts: [{ name: "Button", reference: "button[type=submit]", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost",
      reference: page(`${site}/login`, blur),
      replica: { url: "/fixture/button?variant=ghost&size=default&children=Continue" },
      parts: [{ name: "Button", reference: "button[data-slot=button][type=button] >> nth=0", replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: page(`${site}/login`, blur),
      replica: { url: "/fixture/input?placeholder=Email%20address" },
      parts: [{ name: "Input", reference: "input[type=email]", replica: ".ui-input" }],
    },
    {
      slug: "input",
      state: "focus",
      reference: page(`${site}/login`, { focus: "input[type=email]" }, { wait: 300 }),
      replica: { url: "/fixture/input?placeholder=Email%20address", setup: [{ focus: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Input", reference: "input[type=email]", replica: ".ui-input" }],
    },
    {
      slug: "tabs",
      state: "slim",
      reference: page(demo),
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: "[data-slot=tabs-list] >> nth=0", replica: ".ui-tabs-list" },
        { name: "Active", reference: "[data-slot=tabs-trigger][data-active] >> nth=0", replica: ".ui-tabs-tab[data-active]" },
        {
          name: "Inactive",
          reference: "[data-slot=tabs-trigger]:not([data-active]) >> nth=0",
          replica: ".ui-tabs-tab:not([data-active])",
        },
      ],
    },
    {
      slug: "tabs",
      state: "slim-hover",
      reference: page(demo),
      replica: { url: "/fixture/tabs" },
      force: ["hover"],
      parts: [
        {
          name: "Inactive",
          reference: "[data-slot=tabs-trigger]:not([data-active]) >> nth=0",
          replica: ".ui-tabs-tab:not([data-active])",
        },
      ],
    },
    {
      slug: "tabs",
      state: "segmented",
      reference: page(site, ...reveal("[data-slot=marketing-tabs-list]")),
      replica: { url: "/fixture/tabs?variant=segmented" },
      parts: [
        { name: "List", reference: "[data-slot=marketing-tabs-list] >> nth=0", replica: ".ui-tabs-list" },
        {
          name: "Tab",
          reference: "[data-slot=marketing-tabs-list] >> nth=0 >> [data-slot=marketing-tabs-trigger]:not([data-active]) >> nth=0",
          replica: ".ui-tabs-tab:not([data-active])",
          ignore: ["padding-right"],
        },
      ],
    },
    {
      slug: "card",
      state: "dashboard",
      reference: page(demo),
      replica: { url: "/fixture/card?children=Pages" },
      parts: [
        { name: "Card", reference: pagesCard, replica: ".ui-card", ignore: ["height"] },
        { name: "Header", reference: `${pagesCard} >> [data-slot=card-header]`, replica: ".ui-card-header", ignore: ["height"] },
        { name: "Title", reference: `${pagesCard} >> [data-slot=card-title]`, replica: ".ui-card-title" },
      ],
    },
    {
      slug: "avatar",
      state: "xs",
      reference: page(demo),
      replica: { url: "/fixture/avatar?size=xs" },
      parts: [{ name: "Avatar", reference: "[data-slot=avatar] >> nth=0", replica: ".ui-avatar", ignore: ["background-color"] }],
    },
    {
      slug: "badge",
      state: "ghost-lg",
      reference: page(site, ...reveal("[data-slot=badge]")),
      replica: { url: "/fixture/badge?variant=ghost&size=lg&children=Monthly" },
      parts: [{ name: "Badge", reference: "[data-slot=badge].bg-bg-a1 >> nth=0", replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "warning-sm",
      reference: page(site, ...reveal("[data-slot=badge]")),
      replica: { url: "/fixture/badge?variant=warning&size=sm&children=-20%25" },
      parts: [{ name: "Badge", reference: "[data-slot=badge].bg-amber-a1 >> nth=0", replica: ".ui-badge" }],
    },
    {
      slug: "accordion",
      state: "closed",
      reference: page(site, ...reveal("[data-slot=accordion]")),
      replica: { url: "/fixture/accordion" },
      parts: [
        {
          name: "Item",
          reference: "[data-slot=accordion-item][data-closed] >> nth=0",
          replica: ".ui-accordion > [data-closed] >> nth=0",
          ignore: ["height"],
        },
        {
          name: "Trigger",
          reference: "[data-slot=accordion-item][data-closed] >> nth=0 >> [data-slot=accordion-trigger]",
          replica: ".ui-accordion > [data-closed] >> nth=0 >> .ui-accordion-trigger",
          ignore: ["height"],
        },
      ],
    },
    {
      slug: "accordion",
      state: "closed-hover",
      reference: page(site, ...reveal("[data-slot=accordion]")),
      replica: { url: "/fixture/accordion" },
      force: ["hover"],
      parts: [
        {
          name: "Item",
          reference: "[data-slot=accordion-item][data-closed] >> nth=0",
          replica: ".ui-accordion > [data-closed] >> nth=0",
          ignore: ["height"],
        },
      ],
    },
    {
      slug: "slider",
      state: "thumb",
      reference: page(site, ...reveal("[role=slider]")),
      replica: { url: "/fixture/slider" },
      parts: [{ name: "Thumb", reference: "[role=slider] >> nth=0", replica: ".ui-slider-thumb" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: page(demo, { click: today }, { wait: 500 }),
      replica: { url: "/fixture/menu", setup: [{ click: ".ui-button" }, { wait: 500 }] },
      parts: [
        { name: "Popup", reference: menuPopup, replica: ".ui-menu-popup", ignore: ["height", "width"] },
        {
          name: "Item",
          reference: `${menuPopup} >> [data-slot=dropdown-menu-item] >> nth=1`,
          replica: ".ui-menu-item >> nth=1",
          ignore: ["width"],
        },
        { name: "Separator", reference: `${menuPopup} >> [data-slot=dropdown-menu-separator] >> nth=0`, replica: ".ui-menu-separator >> nth=0" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { click: today }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: ".ui-button" }],
      },
    },
  ],
} satisfies StyleTargets;
