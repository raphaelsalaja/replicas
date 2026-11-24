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
const focus = (selector: string): Step[] => [{ tabTo: selector }, { wait: 400 }];
const signup = 'a[data-component-item=link][href="/signup"]';
const signupBox = `${signup} [data-component-item=link-box]`;
const linkParts = [
  { name: "Link", reference: signupBox, replica: ".ui-link", ignore: ["height"] },
  { name: "Underline", reference: `${signup} [data-component-item=link-label]`, replica: ".ui-link::after", ignore: ["height"] },
];
const accordions = `${docs}/accordions`;
const summary = "[data-component-part=accordion-button] >> nth=0";
const note = "[data-callout-type=note]";
const more = "#page-context-menu button[aria-haspopup]";
const language = "#localization-select-trigger";
const openMenu: Step[] = [{ click: more }, { waitFor: "[role=menu]" }, { wait: 500 }, { mouse: [4, 4] }];
const openLanguage: Step[] = [{ click: language }, { waitFor: "#localization-select-content" }, { wait: 500 }, { mouse: [4, 4] }];
const replicaMenu: Step[] = [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 500 }, { mouse: [4, 4] }];
const replicaSelect: Step[] = [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, { wait: 500 }, { mouse: [4, 4] }];
const inherited = ["color", "font-size", "font-weight", "line-height"];
const system = "button[data-testid=mode-switch-system]";
const lightMode = "button[data-testid=mode-switch-light]";
const toggle = (query = "") => `/fixture/toggle?${query}data-icon-only=true&aria-label=Light&children=A`;
const iconText = ["font-size", "font-weight", "line-height", "letter-spacing"];
const copyPage = "#page-context-menu-button";
const tables = "https://www.mintlify.com/docs/create/list-table";
const table = "[role=region][aria-label='Scrollable table'] >> nth=0";
const groupButton = ".ui-button-group > .ui-button >> nth=0";
const openSearch: Step[] = [{ click: "#search-bar-entry" }, { waitFor: "[data-component-part=search-modal]" }, { wait: 800 }];
const crumbs = "[data-search-item=item-breadcrumbs] >> nth=0";
const learn = "nav[aria-label=Main] button[aria-haspopup=menu]";
const workspace = ".ui-navigation-menu-trigger >> nth=0";
const openLearn: Step[] = [...focus(learn), { press: "Enter" }, { waitFor: "[role=menu]" }, { wait: 500 }];
const openWorkspace: Step[] = [...focus(workspace), { press: "Enter" }, { waitFor: ".ui-navigation-menu-popup" }, { wait: 500 }];
const guides = "[role=menu] a >> nth=1";
const workspaceLink = ".ui-navigation-menu-link >> nth=1";
const tooltips = `${docs}/tooltips`;
const tip = "button[data-base-ui-tooltip-trigger]:has(span.tooltip) >> nth=0";
const tipContent = "[data-component-part=tooltip-content]";
const openTip: Step[] = [{ hover: tip }, { waitFor: tipContent }, { wait: 600 }];
const rightClick = (selector: string): Step[] => [
  { evaluate: `(() => { const t = document.querySelector(${JSON.stringify(selector)}); const r = t.getBoundingClientRect(); t.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: r.x + 10, clientY: r.y + 10, button: 2 })); })()` },
  { waitFor: "[role=menu]" },
  { wait: 500 },
];
const replicaContext = rightClick(".ui-context-menu-trigger");
const codePage = "https://www.mintlify.com/docs/create/code";
const titledPage = "https://www.mintlify.com/docs/organize/navigation";
const group = ".code-block[data-has-header] >> nth=0";
const copyButton = `${group} >> [data-testid=copy-code-button]`;
const treePage = `${docs}/tree`;
const folder = "[role=tree] [role=treeitem][aria-expanded] >> nth=0";
const replicaFolderRow = ".ui-file-tree-folder-trigger >> nth=0";
const expandables = `${docs}/expandables`;
const expandable = "[data-component-part=expandable-button] >> nth=0";
const closeCollapsible: Step[] = [{ click: ".ui-collapsible-trigger" }, { mouse: [4, 4] }, { wait: 500 }];
const openAssistant: Step[] = [{ click: "#assistant-entry" }, { waitFor: "#chat-assistant-textarea" }, { wait: 800 }];
const composer = "div:has(> div > #chat-assistant-textarea)";
const suggestionButton = 'button:has-text("What is the contextual menu?")';
const field = `fieldset[data-component-item=input]:has(${email})`;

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
    {
      slug: "button",
      state: "secondary-focus-visible",
      reference: { url: login, setup: [...blur, ...focus(secondary)] },
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Continue%20with%20email", setup: focus(".ui-button") },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-disabled",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/button?variant=primary&size=base&disabled=true&children=Continue" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "hover",
      reference: { url: login, setup: [...blur, { hover: frame }, { wait: 300 }] },
      replica: { url: "/fixture/input?size=base&placeholder=name%40email.com", setup: [{ hover: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "color", "font-size", "line-height", "letter-spacing"] }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: login, setup: [...blur, ...focus(email)] },
      replica: { url: "/fixture/input?size=base&placeholder=name%40email.com", setup: focus(".ui-input") },
      parts: [{ name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "color", "font-size", "line-height", "letter-spacing"] }],
    },
    {
      slug: "link",
      state: "rest",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/link?href=%23&children=Get%20started" },
      parts: linkParts,
    },
    {
      slug: "link",
      state: "hover",
      reference: { url: login, setup: [...blur, { hover: signup }, { wait: 300 }] },
      replica: { url: "/fixture/link?href=%23&children=Get%20started", setup: [{ hover: ".ui-link" }, { wait: 300 }] },
      parts: linkParts,
    },
    {
      slug: "link",
      state: "focus-visible",
      reference: { url: login, setup: [...blur, ...focus(signup)] },
      replica: { url: "/fixture/link?href=%23&children=Get%20started", setup: focus(".ui-link") },
      parts: linkParts,
    },
    {
      slug: "label",
      state: "rest",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/label?children=Enter%20your%20email" },
      parts: [{ name: "Label", reference: "label[data-component-item=input-label] >> nth=0", replica: ".ui-label" }],
    },
    {
      slug: "separator",
      state: "rest",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Line", reference: "[data-component-item=divider-line] >> nth=0", replica: ".ui-separator" }],
    },
    {
      slug: "accordion",
      state: "rest",
      reference: { url: accordions },
      parts: [
        { name: "Root", reference: "details.accordion >> nth=0", replica: ".ui-accordion >> nth=0", ignore: ["height"] },
        { name: "Trigger", reference: summary, replica: ".ui-accordion-trigger >> nth=0" },
      ],
    },
    {
      slug: "accordion",
      state: "hover",
      reference: { url: accordions, setup: [{ hover: summary }, { wait: 300 }] },
      replica: { setup: [{ hover: ".ui-accordion-trigger >> nth=0" }, { wait: 300 }] },
      parts: [{ name: "Trigger", reference: summary, replica: ".ui-accordion-trigger >> nth=0" }],
    },
    {
      slug: "accordion",
      state: "focus-visible",
      reference: { url: accordions, setup: focus(summary) },
      replica: { setup: focus(".ui-accordion-trigger >> nth=0") },
      parts: [{ name: "Trigger", reference: summary, replica: ".ui-accordion-trigger >> nth=0" }],
    },
    {
      slug: "banner",
      state: "note",
      reference: { url: `${docs}/callouts` },
      replica: { url: "/fixture/banner?variant=note&children=Note" },
      parts: [
        { name: "Banner", reference: note, replica: ".ui-banner", ignore: ["height", ...inherited] },
        { name: "Content", reference: `${note} [data-component-part=callout-content]`, replica: ".ui-banner-description", ignore: ["height"] },
      ],
    },
    {
      slug: "tag",
      state: "rest",
      reference: { url: `${docs}/fields` },
      replica: { url: "/fixture/tag?children=string" },
      parts: [{ name: "Tag", reference: "[data-component-part=field-info-pill] >> nth=0", replica: ".ui-tag", ignore: ["height"] }],
    },
    {
      slug: "tag",
      state: "required",
      reference: { url: `${docs}/fields` },
      replica: { url: "/fixture/tag?variant=required&children=required" },
      parts: [{ name: "Tag", reference: "[data-component-part=field-required-pill] >> nth=0", replica: ".ui-tag", ignore: ["height"] }],
    },
    {
      slug: "tabs",
      state: "hover",
      reference: { url: `${docs}/tabs`, setup: [{ hover: `${tabs} [data-component-part=tab-button][data-active=false] >> nth=0` }, { wait: 300 }] },
      replica: { url: "/fixture/tabs", setup: [{ hover: ".ui-tabs-tab:not([data-active]) >> nth=0" }, { wait: 300 }] },
      parts: [{ name: "Tab", reference: `${tabs} [data-component-part=tab-button][data-active=false] >> nth=0`, replica: ".ui-tabs-tab:not([data-active]) >> nth=0" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: accordions, setup: openMenu },
      replica: { setup: replicaMenu },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup", ignore: ["height"] },
        { name: "Item", reference: "[role=menuitem]:not([data-highlighted]) >> nth=1", replica: ".ui-menu-item:not([data-highlighted]) >> nth=1", ignore: ["height"] },
      ],
    },
    {
      slug: "menu",
      state: "highlighted",
      reference: { url: accordions, setup: [...openMenu, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [...replicaMenu, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: "[role=menuitem][data-highlighted]", replica: ".ui-menu-item[data-highlighted]", ignore: ["height"] }],
    },
    {
      slug: "select",
      state: "rest",
      reference: { url: accordions },
      replica: { url: "/fixture/select" },
      parts: [{ name: "Trigger", reference: language, replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "hover",
      reference: { url: accordions, setup: [{ hover: language }, { wait: 300 }] },
      replica: { url: "/fixture/select", setup: [{ hover: ".ui-select-trigger" }, { wait: 300 }] },
      parts: [{ name: "Trigger", reference: language, replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: { url: accordions, setup: focus(language) },
      replica: { url: "/fixture/select", setup: focus(".ui-select-trigger") },
      parts: [{ name: "Trigger", reference: language, replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "open",
      reference: { url: accordions, setup: openLanguage },
      replica: { url: "/fixture/select", setup: replicaSelect },
      parts: [
        { name: "Popup", reference: "#localization-select-content", replica: ".ui-select-popup", ignore: ["height"] },
        { name: "Item", reference: "[data-component-part=localization-select-item] >> nth=1", replica: ".ui-select-item >> nth=1" },
      ],
    },
    {
      slug: "select",
      state: "highlighted",
      reference: { url: accordions, setup: [...openLanguage, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/select", setup: [...replicaSelect, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: "[data-component-part=localization-select-item][data-highlighted]", replica: ".ui-select-item[data-highlighted]" }],
    },
    {
      slug: "kbd",
      state: "rest",
      reference: { url: accordions, setup: [{ evaluate: "document.querySelector('#search-bar-entry [data-search-item=trigger-hint]').style.display = 'flex'" }, { wait: 200 }] },
      replica: { url: "/fixture/kbd?children=%E2%8C%98K" },
      parts: [{ name: "Kbd", reference: "#search-bar-entry [data-search-item=trigger-hint]", replica: ".ui-kbd" }],
    },
    {
      slug: "toggle",
      state: "pressed",
      reference: { url: accordions },
      replica: { url: toggle("defaultPressed=true&") },
      parts: [{ name: "Toggle", reference: system, replica: ".ui-toggle", ignore: iconText }],
    },
    {
      slug: "toggle",
      state: "rest",
      reference: { url: accordions },
      replica: { url: toggle() },
      parts: [{ name: "Toggle", reference: lightMode, replica: ".ui-toggle", ignore: iconText }],
    },
    {
      slug: "toggle",
      state: "hover",
      reference: { url: accordions, setup: [{ hover: lightMode }, { wait: 300 }] },
      replica: { url: toggle(), setup: [{ hover: ".ui-toggle" }, { wait: 300 }] },
      parts: [{ name: "Toggle", reference: lightMode, replica: ".ui-toggle", ignore: iconText }],
    },
    {
      slug: "toggle",
      state: "focus-visible",
      reference: { url: accordions, setup: focus(lightMode) },
      replica: { url: toggle(), setup: focus(".ui-toggle") },
      parts: [{ name: "Toggle", reference: lightMode, replica: ".ui-toggle", ignore: iconText }],
    },
    {
      slug: "toggle-group",
      state: "rest",
      reference: { url: accordions },
      parts: [{ name: "Group", reference: `div:has(> ${system})`, replica: ".ui-toggle-group-group >> nth=0", ignore: ["height", ...inherited] }],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: tables },
      replica: { url: "/fixture/table" },
      parts: [
        { name: "Table", reference: `${table} >> table`, replica: ".ui-table", ignore: ["height"] },
        { name: "Header", reference: `${table} >> thead`, replica: ".ui-table-header" },
        { name: "Head", reference: `${table} >> th >> nth=0`, replica: ".ui-table-head >> nth=0" },
        { name: "Row", reference: `${table} >> tbody tr >> nth=0`, replica: ".ui-table-body .ui-table-row >> nth=0" },
        { name: "Cell", reference: `${table} >> td >> nth=0`, replica: ".ui-table-cell >> nth=0" },
      ],
    },
    {
      slug: "button-group",
      state: "rest",
      reference: { url: accordions },
      parts: [{ name: "Button", reference: copyPage, replica: groupButton, ignore: inherited }],
    },
    {
      slug: "button-group",
      state: "hover",
      reference: { url: accordions, setup: [{ hover: copyPage }, { wait: 300 }] },
      replica: { setup: [{ hover: groupButton }, { wait: 300 }] },
      parts: [{ name: "Button", reference: copyPage, replica: groupButton, ignore: inherited }],
    },
    {
      slug: "button-group",
      state: "focus-visible",
      reference: { url: accordions, setup: focus(copyPage) },
      replica: { setup: focus(groupButton) },
      parts: [{ name: "Button", reference: copyPage, replica: groupButton, ignore: inherited }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: { url: accordions, setup: [{ click: "#search-bar-entry" }, { waitFor: "[data-component-part=search-modal]" }, { wait: 800 }] },
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette" }, { wait: 800 }] },
      parts: [
        { name: "Popup", reference: "[data-component-part=search-modal]", replica: ".ui-command-palette", ignore: ["height"] },
        { name: "Input", reference: "#search-input", replica: ".ui-command-palette-input" },
      ],
    },
    {
      slug: "breadcrumbs",
      state: "rest",
      reference: { url: accordions, setup: [...openSearch, ...type("#search-input", "tables"), { waitFor: crumbs }, { wait: 800 }] },
      replica: {},
      parts: [
        { name: "List", reference: crumbs, replica: ".ui-breadcrumbs-list", ignore: ["height"] },
        { name: "Crumb", reference: `${crumbs} >> [data-search-item=item-breadcrumb] >> nth=0`, replica: ".ui-breadcrumbs-link >> nth=0", ignore: ["height"] },
        { name: "Separator", reference: `${crumbs} >> [data-search-item=item-breadcrumb-separator] >> nth=0`, replica: ".ui-breadcrumbs-separator svg >> nth=0" },
      ],
    },
    {
      slug: "navigation-menu",
      state: "rest",
      reference: { url: accordions },
      replica: {},
      parts: [
        { name: "List", reference: "nav[aria-label=Main] ul >> nth=0", replica: ".ui-navigation-menu-list", ignore: ["height"] },
        { name: "Trigger", reference: learn, replica: workspace },
      ],
    },
    {
      slug: "navigation-menu",
      state: "hover",
      reference: { url: accordions, setup: [{ hover: learn }, { wait: 300 }] },
      replica: { setup: [{ hover: workspace }, { wait: 300 }] },
      parts: [{ name: "Trigger", reference: learn, replica: workspace }],
    },
    {
      slug: "navigation-menu",
      state: "focus-visible",
      reference: { url: accordions, setup: focus(learn) },
      replica: { setup: focus(workspace) },
      parts: [{ name: "Trigger", reference: learn, replica: workspace }],
    },
    {
      slug: "navigation-menu",
      state: "open",
      reference: { url: accordions, setup: openLearn },
      replica: { setup: openWorkspace },
      parts: [
        { name: "Trigger", reference: learn, replica: workspace, ignore: ["outline-width", "outline-style", "outline-color", "outline-offset"] },
        { name: "Popup", reference: "[role=menu]", replica: ".ui-navigation-menu-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] },
        { name: "Content", reference: "[role=menu]", replica: ".ui-navigation-menu-content", ignore: ["height", "border-top-width", "border-right-width", "border-bottom-width", "border-left-width", "border-top-style", "border-right-style", "border-bottom-style", "border-left-style", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "background-color", "box-shadow", "transition", "transform"] },
        { name: "Item", reference: guides, replica: workspaceLink, ignore: ["height", "row-gap", "column-gap"] },
        { name: "Title", reference: `${guides} >> span >> nth=0`, replica: `${workspaceLink} >> .ui-navigation-menu-title`, ignore: ["height"] },
        { name: "Description", reference: `${guides} >> span >> nth=1`, replica: `${workspaceLink} >> .ui-navigation-menu-description`, ignore: ["height"] },
      ],
    },
    {
      slug: "navigation-menu",
      state: "highlighted",
      reference: { url: accordions, setup: [...openLearn, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [...openWorkspace, { press: "Tab" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: "[role=menu] a:focus", replica: ".ui-navigation-menu-link:focus", ignore: ["height", "row-gap", "column-gap"] }],
    },
    {
      slug: "preview-card",
      state: "rest",
      reference: { url: tooltips },
      replica: {},
      parts: [{ name: "Trigger", reference: `${tip} >> span.tooltip`, replica: ".ui-preview-card-trigger", ignore: ["height", ...inherited, "letter-spacing"] }],
    },
    {
      slug: "preview-card",
      state: "open",
      reference: { url: tooltips, setup: openTip },
      replica: { setup: [{ hover: ".ui-preview-card-trigger" }, { waitFor: ".ui-preview-card-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: tipContent, replica: ".ui-preview-card-popup", ignore: ["height"] }],
    },
    {
      slug: "popover",
      state: "open",
      reference: { url: tooltips, setup: openTip },
      replica: { setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 600 }, { mouse: [4, 4] }] },
      parts: [
        { name: "Popup", reference: tipContent, replica: ".ui-popover-popup", ignore: ["height"] },
        { name: "Title", reference: "[data-component-part=tooltip-headline]", replica: ".ui-popover-title", ignore: ["height"] },
        { name: "Description", reference: "[data-component-part=tooltip-tip]", replica: ".ui-popover-description", ignore: ["height"] },
      ],
    },
    {
      slug: "field",
      state: "rest",
      reference: { url: login, setup: blur },
      replica: {},
      parts: [
        { name: "Field", reference: field, replica: ".ui-field", ignore: ["height"] },
        { name: "Label", reference: `${field} >> label`, replica: ".ui-field-label" },
      ],
    },
    {
      slug: "context-menu",
      state: "open",
      reference: { url: accordions, setup: openMenu },
      replica: { setup: replicaContext },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup", ignore: ["height"] },
        { name: "Item", reference: "[role=menuitem]:not([data-highlighted]) >> nth=1", replica: ".ui-menu-item:not([data-highlighted]) >> nth=1", ignore: ["height"] },
      ],
    },
    {
      slug: "context-menu",
      state: "highlighted",
      reference: { url: accordions, setup: [...openMenu, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [...replicaContext, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: "[role=menuitem][data-highlighted]", replica: ".ui-menu-item[data-highlighted]", ignore: ["height"] }],
    },
    {
      slug: "code-block",
      state: "rest",
      reference: { url: titledPage },
      parts: [
        { name: "Block", reference: group, replica: ".ui-code-block", ignore: ["height"] },
        { name: "Header", reference: `${group} >> [data-component-part=code-block-header]`, replica: ".ui-code-block-header", ignore: ["row-gap", "column-gap"] },
        { name: "Title", reference: `${group} >> [data-component-part=code-block-header-filename] span`, replica: ".ui-code-block-title", ignore: ["width"] },
        { name: "Content", reference: `${group} >> [data-component-part=code-block-root]`, replica: ".ui-code-block-content", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"] },
      ],
    },
    {
      slug: "code-block",
      state: "copy-hover",
      reference: { url: titledPage, setup: [{ hover: copyButton }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-code-block-copy" }, { wait: 400 }] },
      parts: [{ name: "Copy", reference: copyButton, replica: ".ui-code-block-copy" }],
    },
    {
      slug: "code-block",
      state: "copy-focus-visible",
      reference: { url: titledPage, setup: [{ press: "Tab" }, { focus: copyButton }, { wait: 400 }] },
      replica: { setup: [{ press: "Tab" }, { focus: ".ui-code-block-copy" }, { wait: 400 }] },
      parts: [{ name: "Copy", reference: copyButton, replica: ".ui-code-block-copy" }],
    },
    {
      slug: "file-tree",
      state: "rest",
      reference: { url: treePage },
      parts: [
        { name: "Tree", reference: "[role=tree] >> nth=0", replica: ".ui-file-tree", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "Folder", reference: folder, replica: replicaFolderRow, ignore: ["row-gap", "column-gap"] },
        { name: "Name", reference: "[data-component-part=tree-folder-title] >> nth=0", replica: `${replicaFolderRow} >> .ui-file-tree-name` },
        { name: "File", reference: "[role=tree] [role=treeitem]:not([aria-expanded]) >> nth=0", replica: ".ui-file-tree-file >> nth=0", ignore: ["row-gap", "column-gap", "padding-left"] },
      ],
    },
    {
      slug: "file-tree",
      state: "hover",
      reference: { url: treePage, setup: [{ hover: folder }, { wait: 400 }] },
      replica: { setup: [{ hover: replicaFolderRow }, { wait: 400 }] },
      parts: [{ name: "Folder", reference: folder, replica: replicaFolderRow, ignore: ["row-gap", "column-gap"] }],
    },
    {
      slug: "file-tree",
      state: "focus-visible",
      reference: { url: treePage, setup: focus(folder) },
      replica: { setup: focus(replicaFolderRow) },
      parts: [{ name: "Folder", reference: folder, replica: replicaFolderRow, ignore: ["row-gap", "column-gap"] }],
    },
    {
      slug: "collapsible",
      state: "closed",
      reference: { url: expandables },
      replica: { setup: closeCollapsible },
      parts: [
        { name: "Trigger", reference: expandable, replica: ".ui-collapsible-trigger", ignore: ["row-gap", "column-gap"] },
        { name: "Icon", reference: "[data-component-part=expandable-icon] >> nth=0", replica: ".ui-collapsible-caret", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "collapsible",
      state: "hover",
      reference: { url: expandables, setup: [{ hover: expandable }, { wait: 400 }] },
      replica: { setup: [...closeCollapsible, { hover: ".ui-collapsible-trigger" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: expandable, replica: ".ui-collapsible-trigger", ignore: ["row-gap", "column-gap"] }],
    },
    {
      slug: "collapsible",
      state: "focus-visible",
      reference: { url: expandables, setup: focus(expandable) },
      replica: { setup: [...closeCollapsible, ...focus(".ui-collapsible-trigger")] },
      parts: [{ name: "Trigger", reference: expandable, replica: ".ui-collapsible-trigger", ignore: ["row-gap", "column-gap"] }],
    },
    {
      slug: "collapsible",
      state: "open",
      reference: { url: expandables, setup: [{ click: expandable }, { mouse: [4, 4] }, { wait: 600 }] },
      parts: [
        { name: "Trigger", reference: expandable, replica: ".ui-collapsible-trigger", ignore: ["row-gap", "column-gap"] },
        { name: "Icon", reference: "[data-component-part=expandable-icon] >> nth=0", replica: ".ui-collapsible-caret", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "data-table",
      state: "rest",
      reference: { url: tables },
      parts: [
        { name: "Head", reference: `${table} >> th >> nth=1`, replica: ".ui-data-table .ui-table-head >> nth=1", ignore: ["height", "padding-right"] },
        { name: "Cell", reference: `${table} >> tbody tr >> nth=0 >> td >> nth=1`, replica: ".ui-data-table .ui-table-body .ui-table-row >> nth=0 >> .ui-table-cell >> nth=1", ignore: ["height", "padding-right"] },
      ],
    },
    {
      slug: "scroll-area",
      state: "rest",
      reference: { url: codePage },
      parts: [
        { name: "Viewport", reference: "[data-component-part=scroll-area-viewport] >> nth=0", replica: ".ui-scroll-area-viewport", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "Scrollbar", reference: "[data-component-part=scroll-area-scrollbar] >> nth=0", replica: ".ui-scroll-area-scrollbar >> nth=0", ignore: ["height", "width"] },
        { name: "Thumb", reference: "[data-component-part=scroll-area-thumb] >> nth=0", replica: ".ui-scroll-area-thumb >> nth=0", ignore: ["height", "width"] },
      ],
    },
    {
      slug: "prompt-input",
      state: "rest",
      reference: { url: accordions, setup: [...openAssistant, { evaluate: "document.activeElement?.blur()" }, { mouse: [4, 4] }, { wait: 400 }] },
      parts: [
        { name: "Frame", reference: composer, replica: ".ui-prompt-input >> nth=0", ignore: ["height", "transition"] },
        { name: "Textarea", reference: "#chat-assistant-textarea", replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height", "min-height", "box-shadow"] },
      ],
    },
    {
      slug: "prompt-input",
      state: "focus-visible",
      reference: { url: accordions, setup: [...openAssistant, { click: "#chat-assistant-textarea" }, { wait: 400 }] },
      replica: { setup: [{ click: ".ui-prompt-input-textarea >> nth=0" }, { wait: 400 }] },
      parts: [
        { name: "Frame", reference: composer, replica: ".ui-prompt-input >> nth=0", ignore: ["height", "transition"] },
        { name: "Textarea", reference: "#chat-assistant-textarea", replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height", "min-height", "box-shadow"] },
      ],
    },
    {
      slug: "suggestion",
      state: "rest",
      reference: { url: accordions, setup: openAssistant },
      parts: [{ name: "Suggestion", reference: suggestionButton, replica: ".ui-suggestion >> nth=0", ignore: ["transition"] }],
    },
    {
      slug: "suggestion",
      state: "hover",
      reference: { url: accordions, setup: [...openAssistant, { hover: suggestionButton }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-suggestion >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Suggestion", reference: suggestionButton, replica: ".ui-suggestion >> nth=0", ignore: ["transition"] }],
    },
    {
      slug: "suggestion",
      state: "focus-visible",
      reference: { url: accordions, setup: [...openAssistant, ...focus(suggestionButton)] },
      replica: { setup: focus(".ui-suggestion >> nth=0") },
      parts: [{ name: "Suggestion", reference: suggestionButton, replica: ".ui-suggestion >> nth=0", ignore: ["transition"] }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: titledPage, setup: [{ hover: copyButton }, { waitFor: "[role=tooltip]" }, { wait: 600 }] },
      replica: { setup: [{ hover: '.ui-button:has-text("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: "[role=tooltip]", replica: ".ui-tooltip-popup", ignore: ["width", "height", "transform", "translate"] }],
    },
    {
      slug: "form",
      state: "rest",
      reference: { url: login, setup: blur },
      parts: [{ name: "Form", reference: `form:has(${email})`, replica: ".ui-form >> nth=0", ignore: ["width", "height"] }],
    },
    {
      slug: "input-group",
      state: "rest",
      reference: { url: login, setup: blur },
      parts: [
        { name: "Group", reference: "[data-component-item=input-group]:has(input[type=password])", replica: ".ui-input-group", ignore: ["width"] },
        { name: "Input", reference: "input[data-component-item=input-control][type=password]", replica: ".ui-input-group-input", ignore: ["width", "padding-left"] },
        { name: "Suffix", reference: "[data-component-item=input-suffix]", replica: ".ui-input-group-addon >> nth=1", ignore: ["width", "color", "cursor", "font-size", "line-height"] },
      ],
    },
    {
      slug: "text",
      state: "text-14",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/text?variant=text-14&children=Don%27t%20have%20an%20account%3F" },
      parts: [{ name: "Text", reference: "p.text-14-regular >> nth=0", replica: ".ui-text", ignore: ["width", "height"] }],
    },
    {
      slug: "text",
      state: "text-13",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/text?variant=text-13&tone=strong&children=Forgot%20password%3F" },
      parts: [{ name: "Text", reference: "a.text-13-regular >> nth=0", replica: ".ui-text", ignore: ["width", "height", "display", "cursor"] }],
    },
  ],
} satisfies StyleTargets;
