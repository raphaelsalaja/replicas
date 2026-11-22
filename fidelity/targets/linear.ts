import type { StyleTargets } from "../lib/types.ts";

const app = "https://linear.app/$LINEAR_WORKSPACE";
const preferences = `${app}/settings/account/preferences`;
const issues = `${app}/my-issues/assigned`;
const helpMenu = 'button[aria-label="Open Help menu"]';
const menu = '[data-animated-popover-container][aria-label="Menu"]';
const firstDay = '[id="general.firstDayOfWeek-control"]';
const pointerCursors = '[id="interfaceAndTheme.pointerCursors-control"]';
const emoticons = '[id="general.convertTextEmoticons-control"]';
const inherited = ["color", "font-size", "font-weight", "line-height"];

export default {
  style: "linear",
  source: "Linear web app, logged in",
  platform: "web",
  auth: true,
  login: "https://linear.app/login",
  env: ["LINEAR_WORKSPACE", "LINEAR_ISSUE"],
  theme: { mode: "media" },
  targets: [
    {
      slug: "switch",
      state: "off",
      reference: { url: preferences },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: pointerCursors, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${pointerCursors}::after`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: preferences },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: emoticons, replica: ".ui-switch[data-checked]", ignore: inherited },
        { name: "Thumb", reference: `${emoticons}::after`, replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "select",
      state: "rest",
      reference: { url: preferences },
      replica: { url: "/fixture/select?variant=secondary" },
      parts: [{ name: "Trigger", reference: firstDay, replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "open",
      reference: { url: preferences, setup: [{ click: firstDay }, { wait: 600 }] },
      replica: { url: "/fixture/select?variant=secondary", setup: [{ click: ".ui-select-trigger" }, { wait: 600 }, { hover: ".ui-select-item:not([data-selected])" }, { mouse: [4, 4] }, { wait: 200 }] },
      parts: [
        { name: "Popup", reference: "[role=presentation][data-select-variant][data-open]", replica: ".ui-select-popup", ignore: ["height"] },
        { name: "Item", reference: "[role=listbox] [role=option][aria-selected=false]:not([data-highlighted])", replica: ".ui-select-item:not([data-selected], [data-highlighted])" },
        { name: "Selected", reference: "[role=listbox] [role=option][aria-selected=true]", replica: ".ui-select-item[data-selected]" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { click: firstDay }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: ".ui-select-trigger" }],
      },
    },
    {
      slug: "button",
      state: "borderless",
      reference: { url: preferences },
      replica: { url: "/fixture/button?variant=borderless&size=normal&children=Customize" },
      parts: [{ name: "Button", reference: 'button[aria-label="Customize sidebar"]', replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "borderless-hover",
      reference: { url: preferences },
      replica: { url: "/fixture/button?variant=borderless&size=normal&children=Customize" },
      force: ["hover"],
      parts: [{ name: "Button", reference: 'button[aria-label="Customize sidebar"]', replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "muted",
      reference: { url: issues },
      replica: { url: "/fixture/button?variant=muted&size=medium&children=New%20issue" },
      parts: [{ name: "Button", reference: 'button[aria-label="New issue"]', replica: ".ui-button", ignore: ["padding-left"] }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${app}/settings/account/profile` },
      replica: { url: "/fixture/input?size=normal&placeholder=Software%20engineer" },
      parts: [{ name: "Input", reference: "input#title", replica: ".ui-input" }],
    },
    {
      slug: "text",
      state: "title",
      reference: { url: `${app}/issue/$LINEAR_ISSUE` },
      replica: { url: "/fixture/text?variant=title2&children=Polish%20keyboard%20shortcut%20hints" },
      parts: [{ name: "Text", reference: '[role=textbox][aria-label="Issue title"]', replica: ".ui-text", ignore: ["height"] }],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: issues },
      parts: [
        { name: "Active", reference: 'a[href$="/my-issues/assigned"][data-disabled][data-active=true]', replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: 'a[href$="/my-issues/created"][data-disabled]', replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "avatar",
      state: "small",
      reference: { url: issues },
      parts: [
        {
          name: "Avatar",
          reference: '[data-list-row] img[alt^="Avatar of"]',
          replica: '.ui-avatar[data-size="small"]',
          compareWidth: true,
          ignore: [...inherited, "background-color", "box-shadow"],
        },
      ],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: preferences },
      parts: [{ name: "Card", reference: "main section:has(> ul)", replica: ".ui-card", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", ...inherited] }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: issues, setup: [{ click: helpMenu }, { waitFor: menu }] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }] },
      parts: [
        { name: "Popup", reference: menu, replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-bottom"] },
        { name: "Item", reference: `${menu} li[role=option][data-focused=false]`, replica: ".ui-menu-item:not([data-highlighted])" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { click: helpMenu }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: "text=Account" }],
      },
    },
    {
      slug: "kbd",
      state: "menu",
      reference: { url: issues, setup: [{ click: helpMenu }, { waitFor: menu }] },
      replica: { url: "/fixture/kbd?children=%3F" },
      parts: [{ name: "Kbd", reference: `${menu} kbd`, replica: ".ui-kbd" }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: { url: issues, setup: [{ press: "ControlOrMeta+k" }, { waitFor: 'input[aria-label="Command menu"]' }] },
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette-input" }] },
      parts: [
        {
          name: "Popup",
          reference: "div[data-focus-trap-active]:has(> div > [data-action-menu-input])",
          replica: ".ui-command-palette",
          compareWidth: true,
          ignore: ["height"],
        },
        { name: "Input", reference: 'input[aria-label="Command menu"]', replica: ".ui-command-palette-input", ignore: ["padding-right"] },
        { name: "Item", reference: "[role=listbox] li[role=option][data-focused=false]", replica: ".ui-command-palette-item:not([data-highlighted])" },
        { name: "Highlighted", reference: "[role=listbox] li[role=option][data-focused=true]", replica: ".ui-command-palette-item[data-highlighted]" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { press: "ControlOrMeta+k" }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: "text=Open command menu" }],
      },
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: issues, setup: [{ press: "c" }, { waitFor: "#fast_create_modal_content" }] },
      replica: { setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }] },
      parts: [{ name: "Popup", reference: "#fast_create_modal_content", replica: ".ui-dialog-popup", ignore: ["height", ...inherited] }],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { press: "c" }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: "text=Remove member" }],
      },
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: issues, setup: [{ hover: 'button[aria-label="Display options"]' }, { waitFor: "[role=tooltip]" }] },
      replica: { setup: [{ hover: "text=Search" }, { waitFor: ".ui-tooltip-popup" }] },
      parts: [{ name: "Popup", reference: "[role=tooltip]", replica: ".ui-tooltip-popup" }],
    },
  ],
} satisfies StyleTargets;
