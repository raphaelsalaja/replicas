import type { Step, StyleTargets } from "../lib/types.ts";

const dashboard = "https://developer.lens.xyz";
const apps = `${dashboard}/apps`;
const create = `${dashboard}/apps/new`;
const detail = `${dashboard}/apps/$LENS_APP`;
const themes = ["light" as const];

const mask: Step = {
  evaluate: `const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) walker.currentNode.nodeValue = walker.currentNode.nodeValue.replace(/0[x×][0-9a-f]+(\\.{3}|…)[0-9a-f]+/gi, "0×0000...0000");`,
};

const ready: Step[] = [{ waitFor: '[role=tab][data-state="active"]' }, { wait: 600 }, mask];
const form: Step[] = [{ waitFor: "input#metadata\\.name" }, { wait: 600 }];
const list: Step[] = [{ waitFor: "th[data-lens-table-head]" }, { wait: 600 }, mask];

const white = 'button[data-color="black"][data-variant="form"]:has-text("Copy Address")';
const ghost = 'button[data-color="white"][data-variant="ghost"]:has-text("Change")';
const light = 'button[data-variant="light"]:has-text("Disable verification")';
const green = 'button[type="submit"][data-color="green"]';
const profile = 'button[data-lens-dropdown-trigger="select"]';
const toggle = 'button[role="switch"]';
const active = '[role="tab"][data-state="active"]';
const inactive = '[role="tab"][data-state="inactive"]';
const tip = '[class*="zQwXmG__content"]';

const menu: Step[] = [...ready, { click: profile }, { waitFor: '[role="menu"]' }, { wait: 600 }];
const owner: Step[] = [...ready, { click: ghost }, { waitFor: '[role="dialog"]' }, { wait: 800 }];
const tooltip: Step[] = [...form, { hover: '[class*="TzMAcW__trigger"]' }, { waitFor: tip }, { wait: 600 }];

const replicaMenu: Step[] = [{ click: 'button:has-text("Account")' }, { waitFor: ".ui-menu-popup" }, { wait: 600 }];
const replicaDialog: Step[] = [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, { wait: 800 }];
const replicaTooltip: Step[] = [{ hover: '.ui-button:has-text("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }];

const frame = [
  "background-color",
  "box-shadow",
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-right-radius",
  "border-bottom-left-radius",
  "transition",
  "overflow",
];
const type = ["color", "font-size", "font-weight", "line-height", "letter-spacing", "caret-color"];
const padding = ["padding-top", "padding-right", "padding-bottom", "padding-left"];
const chevron = ["padding-right", "background-image", "background-position", "background-repeat", "background-size"];
const outline = ["outline-style", "outline-width", "outline-color", "outline-offset"];
const usernames = `${dashboard}/usernames/new`;
const namespace: Step[] = [{ waitFor: "input#request\\.namespace" }, { wait: 600 }];
const stack = ["row-gap", "column-gap", "flex-direction", "justify-content"];
const ownerTitle = '[role="dialog"] [class*="yIktlW__info"] h5';
const ownerText = '[role="dialog"] [class*="yIktlW__info"] p';
const replicaAlert: Step[] = [{ click: ".ui-button" }, { waitFor: ".ui-alert-dialog-popup" }, { wait: 800 }];
const replicaPopover: Step[] = [{ click: ".ui-button" }, { waitFor: ".ui-popover-popup" }, { wait: 600 }];
const nameLabel = 'label:has(input#metadata\\.name) [class*="Kwz0aG__content"]';
const flexText = ["display", "align-items", "row-gap", "column-gap"];
const legendText = [
  "height",
  "padding-bottom",
  "border-bottom-width",
  "border-bottom-style",
  "border-bottom-color",
  "border-top-left-radius",
  "border-top-right-radius",
];
const ruleBox = '[class*="CeIavG__isChild"]';

export default {
  style: "lens",
  source: "Lens Developer Dashboard at developer.lens.xyz",
  platform: "web",
  auth: true,
  env: ["LENS_APP"],
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "white-focus-visible",
      themes,
      reference: { url: detail, setup: [...ready, { tabTo: white }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=white&children=Copy%20Address", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: white, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "white-focus-pointer",
      themes,
      reference: { url: detail, setup: [...ready, { click: white }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=white&children=Copy%20Address", setup: [{ click: ".ui-button" }, { mouse: [4, 4] }, { wait: 400 }] },
      parts: [{ name: "Button", reference: white, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      themes,
      reference: { url: create, setup: [...form, { tabTo: "input#metadata\\.name" }, { wait: 300 }] },
      replica: { url: "/fixture/input?placeholder=App%20Name", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [
        { name: "Frame", reference: "[data-lens-input-container]:has(input#metadata\\.name)", replica: ".ui-input", ignore: [...type, ...padding, "display", "align-items", "column-gap", "row-gap"] },
        { name: "Input", reference: "input#metadata\\.name", replica: ".ui-input", ignore: [...frame, ...outline] },
      ],
    },
    {
      slug: "select",
      state: "profile-focus-visible",
      themes,
      reference: { url: detail, setup: [...ready, { tabTo: profile }, { wait: 300 }] },
      replica: { url: "/fixture/select?variant=profile", setup: [{ tabTo: ".ui-select-trigger" }, { wait: 300 }] },
      parts: [{ name: "Trigger", reference: profile, replica: ".ui-select-trigger", ignore: chevron }],
    },
    {
      slug: "switch",
      state: "focus-visible",
      themes,
      reference: { url: detail, setup: [...ready, { tabTo: toggle }, { wait: 300 }] },
      replica: { url: "/fixture/switch", setup: [{ tabTo: ".ui-switch" }, { wait: 300 }] },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch" },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      themes,
      reference: { url: detail, setup: [...ready, { tabTo: active }, { wait: 300 }] },
      replica: { url: "/fixture/tabs", setup: [{ tabTo: ".ui-tabs-tab[data-selected]" }, { wait: 300 }] },
      parts: [
        { name: "Active", reference: active, replica: ".ui-tabs-tab[data-selected]", ignore: ["content"] },
        { name: "Underline", reference: `${active} [class*="UlixXW__underline"]`, replica: ".ui-tabs-tab[data-selected]::after" },
      ],
    },
    {
      slug: "checkbox",
      state: "focus-visible",
      themes,
      reference: { url: detail, setup: [...owner, { tabTo: '[role="dialog"] button[role="checkbox"]' }, { wait: 300 }] },
      replica: { url: "/fixture/checkbox", setup: [{ tabTo: ".ui-checkbox" }, { wait: 300 }] },
      parts: [{ name: "Box", reference: '[role="dialog"] button[role="checkbox"]', replica: ".ui-checkbox" }],
    },
    {
      slug: "menu",
      state: "item-highlighted",
      themes,
      reference: { url: detail, setup: [...menu, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [...replicaMenu, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: '[role="menu"] [role="menuitem"][data-highlighted]', replica: ".ui-menu-item[data-highlighted]" }],
    },
    {
      slug: "button",
      state: "white",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/button?variant=white&children=Copy%20Address" },
      parts: [{ name: "Button", reference: white, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "white-hover",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/button?variant=white&children=Copy%20Address" },
      force: ["hover"],
      parts: [{ name: "Button", reference: white, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/button?variant=ghost&children=Change" },
      parts: [{ name: "Button", reference: ghost, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/button?variant=ghost&children=Change" },
      force: ["hover"],
      parts: [{ name: "Button", reference: ghost, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "light",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/button?variant=light&children=Disable%20verification" },
      parts: [{ name: "Button", reference: light, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "light-hover",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/button?variant=light&children=Disable%20verification" },
      force: ["hover"],
      parts: [{ name: "Button", reference: light, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "green",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/button?variant=green&children=Create%20App" },
      parts: [{ name: "Button", reference: green, replica: ".ui-button", ignore: ["height"] }],
    },
    {
      slug: "button",
      state: "green-hover",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/button?variant=green&children=Create%20App" },
      force: ["hover"],
      parts: [{ name: "Button", reference: green, replica: ".ui-button", ignore: ["height"] }],
    },
    {
      slug: "input",
      state: "rest",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/input?placeholder=App%20Name" },
      parts: [
        { name: "Frame", reference: "[data-lens-input-container]:has(input#metadata\\.name)", replica: ".ui-input", ignore: [...type, ...padding, "display", "align-items", "column-gap", "row-gap"] },
        { name: "Input", reference: "input#metadata\\.name", replica: ".ui-input", ignore: frame },
      ],
    },
    {
      slug: "input",
      state: "hover",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/input?placeholder=App%20Name" },
      force: ["hover"],
      parts: [
        { name: "Frame", reference: "[data-lens-input-container]:has(input#metadata\\.name)", replica: ".ui-input", ignore: [...type, ...padding, "display", "align-items", "column-gap", "row-gap"] },
      ],
    },
    {
      slug: "select",
      state: "profile",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/select?variant=profile" },
      parts: [{ name: "Trigger", reference: profile, replica: ".ui-select-trigger", ignore: chevron }],
    },
    {
      slug: "select",
      state: "profile-hover",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/select?variant=profile" },
      force: ["hover"],
      parts: [{ name: "Trigger", reference: profile, replica: ".ui-select-trigger", ignore: chevron }],
    },
    {
      slug: "menu",
      state: "open",
      themes,
      reference: { url: detail, setup: menu },
      replica: { setup: replicaMenu },
      parts: [
        { name: "Popup", reference: '[role="menu"]', replica: ".ui-menu-popup", ignore: [...padding, "row-gap", "column-gap", "height"] },
        { name: "Item", reference: '[role="menu"] [role="menuitem"]', replica: ".ui-menu-item" },
      ],
    },
    {
      slug: "menu",
      state: "item-hover",
      themes,
      reference: { url: detail, setup: menu },
      replica: { setup: replicaMenu },
      force: ["hover"],
      parts: [{ name: "Item", reference: '[role="menu"] [role="menuitem"]', replica: ".ui-menu-item" }],
    },
    {
      slug: "tabs",
      state: "rest",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: '[role="tablist"]', replica: ".ui-tabs-list", ignore: ["box-shadow", "height"] },
        { name: "Active", reference: active, replica: ".ui-tabs-tab[data-selected]", ignore: ["content"] },
        { name: "Active spacer", reference: `${active}::before`, replica: ".ui-tabs-tab[data-selected]::before", ignore: ["content"] },
        { name: "Underline", reference: `${active} [class*="UlixXW__underline"]`, replica: ".ui-tabs-tab[data-selected]::after" },
        { name: "Inactive", reference: inactive, replica: ".ui-tabs-tab:not([data-selected])", ignore: ["content"] },
      ],
    },
    {
      slug: "tabs",
      state: "hover",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/tabs" },
      force: ["hover"],
      parts: [{ name: "Inactive", reference: inactive, replica: ".ui-tabs-tab:not([data-selected])", ignore: ["content"] }],
    },
    {
      slug: "switch",
      state: "off",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch" },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "hover",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/switch" },
      force: ["hover"],
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch" },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "checkbox",
      state: "rest",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/checkbox" },
      parts: [{ name: "Box", reference: '[role="dialog"] button[role="checkbox"]', replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "hover",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/checkbox" },
      force: ["hover"],
      parts: [{ name: "Box", reference: '[role="dialog"] button[role="checkbox"]', replica: ".ui-checkbox" }],
    },
    {
      slug: "dialog",
      state: "open",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/dialog?size=large", setup: replicaDialog },
      parts: [{ name: "Popup", reference: '[role="dialog"]', replica: ".ui-dialog-popup", ignore: ["height", "transform", ...padding] }],
    },
    {
      slug: "tooltip",
      state: "open",
      themes,
      reference: { url: create, setup: tooltip },
      replica: { setup: replicaTooltip },
      parts: [{ name: "Popup", reference: tip, replica: ".ui-tooltip-popup", ignore: ["height"] }],
    },
    {
      slug: "avatar",
      state: "rest",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/avatar" },
      parts: [{ name: "Avatar", reference: '[class*="3r9KwW__avatar"]', replica: ".ui-avatar" }],
    },
    {
      slug: "badge",
      state: "testnet",
      themes,
      reference: { url: apps, setup: list },
      replica: { url: "/fixture/badge?variant=testnet&children=Testnet%20Mode" },
      parts: [{ name: "Badge", reference: '[class*="vw9BAG__badge"]', replica: ".ui-badge", ignore: ["opacity", "transform", "position"] }],
    },
    {
      slug: "alert-dialog",
      state: "open",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/alert-dialog", setup: replicaAlert },
      parts: [
        { name: "Popup", reference: '[role="dialog"]', replica: ".ui-alert-dialog-popup", ignore: ["height", "transform", ...padding] },
        { name: "Title", reference: ownerTitle, replica: ".ui-alert-dialog-title", ignore: flexText },
        { name: "Description", reference: ownerText, replica: ".ui-alert-dialog-description", ignore: ["height"] },
        { name: "Backdrop", reference: '[class*="1Ux57a__overlay"]', replica: ".ui-alert-dialog-backdrop" },
      ],
    },
    {
      slug: "popover",
      state: "open",
      themes,
      reference: { url: detail, setup: menu },
      replica: { url: "/fixture/popover", setup: replicaPopover },
      parts: [{ name: "Popup", reference: '[role="menu"]', replica: ".ui-popover-popup", ignore: ["height", "min-width", "max-width", ...padding, ...stack] }],
    },
    {
      slug: "field",
      state: "rest",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/field" },
      parts: [{ name: "Label", reference: nameLabel, replica: ".ui-field-label", ignore: ["justify-content", ...flexText] }],
    },
    {
      slug: "form",
      state: "rest",
      themes,
      reference: { url: create, setup: form },
      parts: [{ name: "Form", reference: '[class*="TFAyLW__inputs"]', replica: ".ui-form", ignore: ["height"] }],
    },
    {
      slug: "fieldset",
      state: "rest",
      themes,
      reference: { url: usernames, setup: namespace },
      replica: { url: "/fixture/fieldset" },
      parts: [
        { name: "Fieldset", reference: `${ruleBox} >> nth=0`, replica: ".ui-fieldset", ignore: ["height"] },
        { name: "Legend", reference: `${ruleBox} >> nth=0 >> [class*="CeIavG__header"]`, replica: ".ui-fieldset-legend", ignore: ["height", "font-weight", "line-height"] },
        { name: "Legend Text", reference: `${ruleBox} >> nth=0 >> [class*="CeIavG__title"]`, replica: ".ui-fieldset-legend", ignore: legendText },
      ],
    },
  ],
} satisfies StyleTargets;
