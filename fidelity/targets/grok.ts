import type { Step, StyleTargets } from "../lib/types.ts";

const home = "https://grok.com/";
const composer = "[aria-label='Message Grok']";
const ready: Step[] = [{ waitFor: composer }, { wait: 1500 }];
const dialog = "[role=dialog]:has([data-settings-shell])";
const settings: Step[] = [
  ...ready,
  { click: "[aria-label^='Account menu for']" },
  { waitFor: "[role=menu]" },
  { wait: 400 },
  { click: "[role=menu] [role=menuitem]:has-text('Settings')" },
  { waitFor: `${dialog} [data-settings-tab]` },
  { wait: 900 },
];
const appearance: Step[] = [...settings, { click: `${dialog} [data-settings-tab=appearance]` }, { wait: 900 }];
const language = `${dialog} button:has-text('English')`;
const languageMenu = "[role=menu][data-menu-panel]";
const search = "[aria-label='Search']";
const palette = "[role=dialog][data-analytics-name=command_menu]";
const tooltip = "[role=presentation][data-side][data-open]:has(kbd) > *";
const modelMenu = "[role=menu][aria-labelledby=model-select-trigger]";
const inherited = ["color", "font-size", "font-weight", "line-height", "letter-spacing"];

export default {
  style: "grok",
  source: "Grok web app, logged in",
  platform: "web",
  auth: true,
  login: "https://grok.com",
  proprietaryFonts: ["X VF"],
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "secondary",
      reference: { url: home, setup: ready },
      replica: { url: "/fixture/button?variant=secondary&size=sm&children=Invite%20teammates" },
      parts: [{ name: "Button", reference: "button:has-text('Invite teammates')", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: home, setup: ready },
      replica: { url: "/fixture/button?variant=secondary&size=sm&children=Invite%20teammates" },
      force: ["hover"],
      parts: [{ name: "Button", reference: "button:has-text('Invite teammates')", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-icon",
      reference: { url: home, setup: ready },
      replica: { url: "/fixture/button?variant=ghost&size=lg&iconOnly=true&children=%E2%8C%95" },
      parts: [{ name: "Button", reference: search, replica: ".ui-button", ignore: ["font-size", "line-height", "letter-spacing"] }],
    },
    {
      slug: "button",
      state: "ghost-icon-hover",
      reference: { url: home, setup: ready },
      replica: { url: "/fixture/button?variant=ghost&size=lg&iconOnly=true&children=%E2%8C%95" },
      force: ["hover"],
      parts: [{ name: "Button", reference: search, replica: ".ui-button", ignore: ["font-size", "line-height", "letter-spacing"] }],
    },
    {
      slug: "button",
      state: "outline",
      reference: { url: home, setup: settings },
      replica: { url: "/fixture/button?variant=outline&size=md&children=Manage%20Account" },
      parts: [{ name: "Button", reference: `${dialog} button:has-text('Manage Account')`, replica: ".ui-button" }],
    },
    {
      slug: "toggle",
      state: "rest",
      reference: { url: home, setup: ready },
      replica: { url: "/fixture/toggle?children=Private" },
      parts: [{ name: "Toggle", reference: "[aria-label='Switch to Private Chat']", replica: ".ui-toggle" }],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: home, setup: appearance },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: `${dialog} [role=switch][aria-checked=false]`, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${dialog} [role=switch][aria-checked=false] > *`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: home, setup: appearance },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${dialog} [role=switch][aria-checked=true]`, replica: ".ui-switch[data-checked]", ignore: inherited },
        { name: "Thumb", reference: `${dialog} [role=switch][aria-checked=true] > *`, replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: home, setup: settings },
      replica: { url: "/fixture/input?placeholder=Search" },
      parts: [{ name: "Field", reference: `${dialog} nav label:has(input)`, replica: ".ui-input", ignore: ["padding-left", ...inherited] }],
    },
    {
      slug: "select",
      state: "rest",
      reference: { url: home, setup: settings },
      replica: { url: "/fixture/select" },
      parts: [
        { name: "Trigger", reference: language, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${language} svg`, replica: ".ui-select-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "select",
      state: "open",
      reference: { url: home, setup: [...settings, { click: language }, { waitFor: languageMenu }, { wait: 500 }, { mouse: [4, 4] }, { wait: 200 }] },
      replica: { url: "/fixture/select", setup: [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, { wait: 500 }, { mouse: [4, 4] }, { wait: 200 }] },
      parts: [
        { name: "Popup", reference: languageMenu, replica: ".ui-select-popup", ignore: ["height"] },
        { name: "Item", reference: `${languageMenu} [role=menuitemradio][aria-checked=false]:not([data-highlighted])`, replica: ".ui-select-item:not([data-selected], [data-highlighted])" },
      ],
    },
    {
      slug: "tabs",
      state: "nav",
      reference: { url: home, setup: settings },
      replica: { url: "/fixture/tabs?variant=nav" },
      parts: [
        { name: "Active", reference: `${dialog} [data-settings-tab][aria-current=true]`, replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: `${dialog} [data-settings-tab]:not([aria-current])`, replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: home, setup: ready },
      replica: { url: "/fixture/card?children=Bring%20Grok%20to%20your%20team" },
      parts: [{ name: "Card", reference: "[aria-label='Bring Grok to your team'][data-slot=card]", replica: ".ui-card", ignore: ["height"] }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: home, setup: [...ready, { hover: search }, { waitFor: tooltip }, { wait: 500 }] },
      replica: { setup: [{ hover: "button[data-base-ui-tooltip-trigger]:has-text('Search')" }, { waitFor: ".ui-tooltip-popup" }, { wait: 500 }] },
      parts: [{ name: "Popup", reference: tooltip, replica: ".ui-tooltip-popup" }],
    },
    {
      slug: "kbd",
      state: "tooltip",
      reference: { url: home, setup: [...ready, { hover: search }, { waitFor: tooltip }, { wait: 500 }] },
      replica: { url: "/fixture/kbd?children=%E2%8C%98" },
      parts: [{ name: "Kbd", reference: `${tooltip} kbd`, replica: ".ui-kbd" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: home, setup: [...ready, { click: "#model-select-trigger" }, { waitFor: modelMenu }, { wait: 500 }, { mouse: [4, 4] }, { wait: 200 }] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 500 }, { mouse: [4, 4] }, { wait: 200 }] },
      parts: [
        { name: "Popup", reference: modelMenu, replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-bottom"] },
        { name: "Item", reference: `${modelMenu} [role=menuitemcheckbox][aria-checked=false]:not([data-highlighted])`, replica: ".ui-menu-item:not([data-highlighted])" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 500 }, { click: "#model-select-trigger" }],
        replica: [{ press: "Escape" }, { wait: 500 }, { click: "text=Account" }],
      },
    },
    {
      slug: "command-palette",
      state: "open",
      reference: { url: home, setup: [...ready, { click: search }, { waitFor: palette }, { wait: 700 }, { mouse: [4, 4] }] },
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette-input" }, { wait: 700 }, { mouse: [4, 4] }] },
      parts: [
        { name: "Popup", reference: palette, replica: ".ui-command-palette", compareWidth: true, ignore: ["height"] },
        { name: "Input", reference: `${palette} input[role=combobox]`, replica: ".ui-command-palette-input", ignore: ["padding-right", "padding-left"] },
        { name: "Item", reference: `${palette} [role=option]:not([data-highlighted])`, replica: ".ui-command-palette-item:not([data-highlighted])", ignore: ["padding-left"] },
        { name: "Highlighted", reference: `${palette} [role=option][data-highlighted]`, replica: ".ui-command-palette-item[data-highlighted]", ignore: ["padding-left"] },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }],
        replica: [{ press: "Escape" }],
      },
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: home, setup: settings },
      replica: { url: "/fixture/dialog?size=xl", setup: [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, { wait: 700 }] },
      parts: [{ name: "Popup", reference: dialog, replica: ".ui-dialog-popup", compareWidth: true, ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", ...inherited] }],
    },
  ],
} satisfies StyleTargets;
