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
const box = '[class*="xUKcpq__box"]';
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

const spec = (value: unknown) => encodeURIComponent(JSON.stringify(value));
const settings = `/fixture/settings?spec=${spec({
  width: 732,
  sections: [
    { rows: [{ label: "Make your app free to interact", hint: "Sponsor user transactions.", control: { type: "button", label: "Enable Sponsorships", variant: "white" } }] },
    { title: "Configuration", rows: [{ label: "Graph", control: { type: "text", value: "None" } }] },
  ],
})}`;
const layout = (active: string) =>
  `/fixture/settings-layout?spec=${spec({
    height: 664,
    title: "Apps",
    nav: [
      { items: [{ label: "Apps", active: active === "Apps" || undefined }] },
      { label: "Your Contracts", items: ["Feeds", "Graphs", "Groups", "Usernames", "Sponsorship"].map((label) => ({ label, active: label === active || undefined })) },
    ],
    sections: [],
  })}`;
const back = 'a[class*="Bg2BGa__backLink"]';
const backReplica = "/fixture/link?variant=back&children=Back%20to%20Apps&href=%23";
const empty = '[class*="ucmjXq__empty"]';
const panel = '[class*="5JMomq__panel"]';
const link = (href: string) => `aside a[href="${href}"]`;
const item = (name: string) => `.ui-settings-layout-nav-item:has-text("${name}")`;
const iconSlot = ["padding-left"];
const usernames = `${dashboard}/usernames/new`;
const namespace: Step[] = [{ waitFor: "input#request\\.namespace" }, { wait: 600 }];
const warning = '[role="dialog"] [class*="yIktlW__warning"]';
const confirmation = '[role="dialog"] [class*="yIktlW__confirmation"]';
const stack = ["row-gap", "column-gap", "flex-direction", "justify-content"];
const ownerTitle = '[role="dialog"] [class*="yIktlW__info"] h5';
const ownerText = '[role="dialog"] [class*="yIktlW__info"] p';
const replicaAlert: Step[] = [{ click: ".ui-button" }, { waitFor: ".ui-alert-dialog-popup" }, { wait: 800 }];
const replicaPopover: Step[] = [{ click: ".ui-button" }, { waitFor: ".ui-popover-popup" }, { wait: 600 }];
const unit = "[data-lens-input-container]:has(input[type=number])";
const unitInput = "input#request\\.rules\\.required\\.0\\.usernameLengthRule\\.minLength";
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
      slug: "settings",
      state: "rest",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: settings },
      parts: [
        { name: "Group", reference: panel, replica: ".ui-settings-group", ignore: [...padding, "row-gap", "column-gap"] },
        {
          name: "Row",
          reference: panel,
          replica: ".ui-settings-row",
          ignore: ["height", "border-top-width", "border-right-width", "border-bottom-width", "border-left-width", "border-top-style", "border-right-style", "border-bottom-style", "border-left-style", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "background-color"],
        },
        { name: "Label", reference: `${panel} h5`, replica: ".ui-settings-label" },
        { name: "Hint", reference: `${panel} p`, replica: ".ui-settings-hint" },
        { name: "Title", reference: '[class*="7Xdsua__header"] p > span:text-is("Configuration")', replica: ".ui-settings-title" },
      ],
    },
    {
      slug: "settings-layout",
      state: "rest",
      themes,
      reference: { url: apps, setup: list },
      replica: { url: layout("Apps") },
      parts: [
        { name: "Nav", reference: '[class*="B3lG5a__menu"]', replica: ".ui-settings-layout-nav", ignore: ["padding-left", "padding-right", "height"] },
        { name: "Nav inner", reference: 'aside[class*="6H6AiW__menu"]', replica: ".ui-settings-layout-nav", ignore: ["padding-top", "padding-bottom", "padding-left", "background-color", "height", "transition", "border-right-width", "border-right-style", "border-right-color"] },
        { name: "NavLabel", reference: '[class*="6H6AiW__label"]', replica: ".ui-settings-layout-nav-label" },
        { name: "NavItem", reference: link("/feeds"), replica: item("Feeds"), ignore: iconSlot },
        { name: "Content", reference: '[class*="B3lG5a__content"]', replica: ".ui-settings-layout-content", ignore: ["height"] },
        { name: "Title", reference: '[class*="to4nYa__header"] h1', replica: ".ui-settings-layout-title" },
      ],
    },
    {
      slug: "settings-layout",
      state: "item-hover",
      themes,
      reference: { url: apps, setup: list },
      replica: { url: layout("Apps") },
      force: ["hover"],
      parts: [{ name: "NavItem", reference: link("/feeds"), replica: item("Feeds"), ignore: iconSlot }],
    },
    {
      slug: "settings-layout",
      state: "item-active",
      themes,
      reference: { url: apps, setup: list },
      replica: { url: layout("Apps") },
      parts: [{ name: "NavItem", reference: link("/apps"), replica: item("Apps"), ignore: iconSlot }],
    },
    {
      slug: "settings-layout",
      state: "item-focus-visible",
      themes,
      reference: { url: apps, setup: [...list, { tabTo: link("/feeds") }, { wait: 300 }] },
      replica: { url: layout("Apps"), setup: [{ tabTo: item("Feeds") }, { wait: 300 }] },
      parts: [{ name: "NavItem", reference: link("/feeds"), replica: item("Feeds"), ignore: iconSlot }],
    },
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
      slug: "textarea",
      state: "focus-visible",
      themes,
      reference: { url: create, setup: [...form, { tabTo: "textarea#metadata\\.description" }, { wait: 300 }] },
      replica: { url: "/fixture/textarea?placeholder=App%20Description&rows=4", setup: [{ tabTo: ".ui-textarea" }, { wait: 300 }] },
      parts: [
        { name: "Frame", reference: "[data-lens-input-container]:has(textarea)", replica: ".ui-textarea", ignore: [...type, ...padding, "display", "align-items", "column-gap", "row-gap", "height", "min-height"] },
        { name: "Textarea", reference: "textarea#metadata\\.description", replica: ".ui-textarea", ignore: [...frame, ...outline, "height"] },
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
      slug: "textarea",
      state: "rest",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/textarea?placeholder=App%20Description&rows=4" },
      parts: [
        { name: "Frame", reference: "[data-lens-input-container]:has(textarea)", replica: ".ui-textarea", ignore: [...type, ...padding, "display", "align-items", "column-gap", "row-gap", "height", "min-height"] },
        { name: "Textarea", reference: "textarea#metadata\\.description", replica: ".ui-textarea", ignore: [...frame, "height"] },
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
      slug: "card",
      state: "rest",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/card" },
      parts: [
        { name: "Card", reference: box, replica: ".ui-card", ignore: ["height"] },
        { name: "Header", reference: `${box} [class*="xUKcpq__header"]`, replica: ".ui-card-header", ignore: ["height"] },
        { name: "Title", reference: `${box} [class*="xUKcpq__title"]`, replica: ".ui-card-title" },
        { name: "Description", reference: `${box} [class*="xUKcpq__text"]`, replica: ".ui-card-description" },
      ],
    },
    {
      slug: "link",
      state: "back",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: backReplica },
      parts: [{ name: "Link", reference: back, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "back-hover",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: backReplica },
      force: ["hover"],
      parts: [{ name: "Link", reference: back, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "back-focus-visible",
      themes,
      reference: { url: detail, setup: [...ready, { tabTo: back }, { wait: 300 }] },
      replica: { url: backReplica, setup: [{ tabTo: ".ui-link" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: back, replica: ".ui-link" }],
    },
    {
      slug: "label",
      state: "rest",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/label?children=Testnet%20Mode" },
      parts: [{ name: "Label", reference: 'label[class*="XT-ybG__label"]', replica: ".ui-label" }],
    },
    {
      slug: "empty",
      state: "rest",
      themes,
      reference: { url: detail, setup: ready },
      replica: { url: "/fixture/empty" },
      parts: [
        { name: "Root", reference: empty, replica: ".ui-empty", ignore: ["height", "min-height"] },
        { name: "Title", reference: `${empty} h1`, replica: ".ui-empty-title" },
        { name: "Description", reference: `${empty} p`, replica: ".ui-empty-description" },
      ],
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
      slug: "table",
      state: "root",
      themes,
      reference: { url: apps, setup: list },
      replica: { url: "/fixture/table?variant=root" },
      parts: [
        { name: "Container", reference: '[data-lens-table-variant="root"]', replica: ".ui-table-container", ignore: ["height"] },
        { name: "Header row", reference: "thead tr[data-lens-table-row]", replica: ".ui-table-header .ui-table-row" },
        { name: "Head", reference: "th[data-lens-table-head]:nth-child(2)", replica: ".ui-table-head:nth-child(2)" },
        { name: "Cell", reference: "tbody td:nth-child(2)", replica: ".ui-table-cell:nth-child(2)" },
      ],
    },
    {
      slug: "banner",
      state: "warning",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/banner?variant=warning" },
      parts: [
        { name: "Root", reference: warning, replica: ".ui-banner", ignore: ["height", ...stack] },
        { name: "Description", reference: `${warning} [class*="yIktlW__description"]`, replica: ".ui-banner-description", ignore: ["height"] },
      ],
    },
    {
      slug: "banner",
      state: "confirmation",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/banner?variant=confirmation" },
      parts: [
        { name: "Root", reference: confirmation, replica: ".ui-banner", ignore: ["height", "flex-direction", "justify-content"] },
        { name: "Description", reference: `${confirmation} [class*="yIktlW__description"]`, replica: ".ui-banner-description", ignore: ["height"] },
      ],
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
      slug: "input-group",
      state: "rest",
      themes,
      reference: { url: usernames, setup: namespace },
      replica: { url: "/fixture/input-group?placeholder=Characters" },
      parts: [
        { name: "Root", reference: unit, replica: ".ui-input-group", ignore: [...padding, "row-gap", "column-gap", "overflow"] },
        { name: "Input", reference: unitInput, replica: ".ui-input-group-input", ignore: [...padding, "display", "row-gap", "column-gap", "outline-color"] },
        { name: "Addon", reference: `${unit} > div:has-text("Characters")`, replica: ".ui-input-group-addon", ignore: [...padding, "height", "justify-content"] },
      ],
    },
    {
      slug: "input-group",
      state: "hover",
      themes,
      reference: { url: usernames, setup: namespace },
      replica: { url: "/fixture/input-group?placeholder=Characters" },
      force: ["hover"],
      parts: [{ name: "Root", reference: unit, replica: ".ui-input-group", ignore: [...padding, "row-gap", "column-gap", "overflow"] }],
    },
    {
      slug: "input-group",
      state: "focus-visible",
      themes,
      reference: { url: usernames, setup: [...namespace, { tabTo: unitInput }, { wait: 300 }] },
      replica: { url: "/fixture/input-group?placeholder=Characters", setup: [{ tabTo: ".ui-input-group-input" }, { wait: 300 }] },
      parts: [{ name: "Root", reference: unit, replica: ".ui-input-group", ignore: [...padding, "row-gap", "column-gap", "overflow"] }],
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
    {
      slug: "text",
      state: "title",
      themes,
      reference: { url: apps, setup: list },
      replica: { url: "/fixture/text?variant=title&children=Apps" },
      parts: [{ name: "Text", reference: '[class*="to4nYa__header"] h1', replica: ".ui-text" }],
    },
    {
      slug: "text",
      state: "heading",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/text?variant=heading&children=Change%20Owner" },
      parts: [{ name: "Text", reference: ownerTitle, replica: ".ui-text", ignore: flexText }],
    },
    {
      slug: "text",
      state: "body-secondary",
      themes,
      reference: { url: detail, setup: owner },
      replica: { url: "/fixture/text?tone=secondary&children=Define%20the%20address%20who%20will%20be%20assigned%20ownership." },
      parts: [{ name: "Text", reference: ownerText, replica: ".ui-text" }],
    },
    {
      slug: "text",
      state: "small-secondary",
      themes,
      reference: { url: create, setup: form },
      replica: { url: "/fixture/text?variant=small&tone=secondary&children=Name" },
      parts: [{ name: "Text", reference: nameLabel, replica: ".ui-text", ignore: flexText }],
    },
  ],
} satisfies StyleTargets;
