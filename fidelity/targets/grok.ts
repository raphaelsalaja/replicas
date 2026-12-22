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
const thread = "https://grok.com/c/$GROK_CHAT";
const reply: Step[] = [...ready, { waitFor: "table" }, { wait: 1000 }];
const account: Step[] = [...settings, { click: `${dialog} [data-settings-tab=account]` }, { wait: 900 }];
const connectors: Step[] = [...settings, { click: `${dialog} [data-settings-tab=connectors]` }, { wait: 900 }];
const handle = `${dialog} a[href^='https://x.com/']`;
const handleLink = "/fixture/link?variant=muted&href=%23&children=%40acme";
const pills = `${dialog} [role=group][aria-label='App categories']`;
const codeCard = "[data-code-card] >> nth=0";
const group = ".ui-toggle-group-group[data-variant=default] >> nth=0";
const thoughtToggle = "[data-testid=conversation-thought-toggle]";
const profileImage = "[aria-label^='Account menu for'] img";

export default {
  style: "grok",
  source: "Grok web app, logged in",
  platform: "web",
  auth: true,
  login: "https://grok.com",
  proprietaryFonts: ["X VF", "X Mono VF"],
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
      slug: "button",
      state: "secondary-focus-visible",
      reference: { url: home, setup: [...ready, { tabTo: "button:has-text('Invite teammates')" }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=secondary&size=sm&children=Invite%20teammates", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: "button:has-text('Invite teammates')", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-icon-focus-visible",
      reference: { url: home, setup: [...ready, { tabTo: search }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=ghost&size=lg&iconOnly=true&children=%E2%8C%95", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: search, replica: ".ui-button", ignore: ["font-size", "line-height", "letter-spacing"] }],
    },
    {
      slug: "button",
      state: "outline-focus-visible",
      reference: { url: home, setup: [...settings, { tabTo: `${dialog} button:has-text('Manage Account')` }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=outline&size=md&children=Manage%20Account", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: `${dialog} button:has-text('Manage Account')`, replica: ".ui-button" }],
    },
    {
      slug: "toggle",
      state: "focus-visible",
      reference: { url: home, setup: [...ready, { tabTo: "[aria-label='Switch to Private Chat']" }, { wait: 300 }] },
      replica: { url: "/fixture/toggle?children=Private", setup: [{ tabTo: ".ui-toggle" }, { wait: 300 }] },
      parts: [{ name: "Toggle", reference: "[aria-label='Switch to Private Chat']", replica: ".ui-toggle" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: home, setup: [...settings, { tabTo: `${dialog} nav input` }, { wait: 300 }] },
      replica: { url: "/fixture/input?placeholder=Search", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Field", reference: `${dialog} nav label:has(input)`, replica: ".ui-input", ignore: ["padding-left", ...inherited] }],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: { url: home, setup: [...settings, { tabTo: language }, { wait: 300 }] },
      replica: { url: "/fixture/select", setup: [{ tabTo: ".ui-select-trigger" }, { wait: 300 }] },
      parts: [
        { name: "Trigger", reference: language, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${language} svg`, replica: ".ui-select-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "select",
      state: "open-highlighted",
      reference: { url: home, setup: [...settings, { focus: language }, { press: "Enter" }, { waitFor: languageMenu }, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/select", setup: [{ focus: ".ui-select-trigger" }, { press: "Enter" }, { waitFor: ".ui-select-popup" }, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Highlighted", reference: `${languageMenu} [data-highlighted]`, replica: ".ui-select-item[data-highlighted]" }],
    },
    {
      slug: "switch",
      state: "focus-visible",
      reference: { url: home, setup: [...appearance, { tabTo: `${dialog} [role=switch][aria-checked=false]` }, { wait: 300 }] },
      replica: { url: "/fixture/switch", setup: [{ tabTo: ".ui-switch" }, { wait: 300 }] },
      parts: [{ name: "Track", reference: `${dialog} [role=switch][aria-checked=false]`, replica: ".ui-switch", ignore: inherited }],
    },
    {
      slug: "tabs",
      state: "nav-focus-visible",
      reference: { url: home, setup: [...settings, { tabTo: `${dialog} [data-settings-tab][aria-current=true]` }, { wait: 300 }] },
      replica: { url: "/fixture/tabs?variant=nav", setup: [{ tabTo: ".ui-tabs-tab[data-selected]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: `${dialog} [data-settings-tab][aria-current=true]`, replica: ".ui-tabs-tab[data-selected]" }],
    },
    {
      slug: "menu",
      state: "open-highlighted",
      reference: { url: home, setup: [...ready, { focus: "#model-select-trigger" }, { press: "Enter" }, { waitFor: modelMenu }, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [{ focus: "button:has-text('Account')" }, { press: "Enter" }, { waitFor: ".ui-menu-popup" }, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Highlighted", reference: `${modelMenu} [data-highlighted]`, replica: ".ui-menu-item[data-highlighted]" }],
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
        { name: "Active", reference: `${dialog} [data-settings-tab][aria-current=true]`, replica: ".ui-tabs-tab[data-selected]" },
        { name: "Tab", reference: `${dialog} [data-settings-tab]:not([aria-current])`, replica: ".ui-tabs-tab:not([data-selected])" },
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
      replica: { setup: [{ hover: ".ui-button:has-text('Search')" }, { waitFor: ".ui-tooltip-popup" }, { wait: 500 }] },
      parts: [{ name: "Popup", reference: tooltip, replica: ".ui-tooltip-popup" }],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: thread, setup: reply },
      replica: { url: "/fixture/table" },
      parts: [
        { name: "Container", reference: "[data-markdown-table] > div >> nth=0", replica: ".ui-table-container", ignore: ["height", "max-width"] },
        { name: "Table", reference: "table >> nth=0", replica: ".ui-table", ignore: ["height"] },
        { name: "Head", reference: "table >> nth=0 >> th >> nth=0", replica: ".ui-table-head >> nth=0", ignore: ["height"] },
        { name: "Row", reference: "table >> nth=0 >> tbody tr >> nth=0", replica: ".ui-table-body .ui-table-row >> nth=0", ignore: ["height"] },
        { name: "Cell", reference: "table >> nth=0 >> tbody td >> nth=0", replica: ".ui-table-body .ui-table-cell >> nth=0", ignore: ["height", "max-width", "white-space", "font-variant-numeric"] },
      ],
    },
    {
      slug: "checkbox",
      state: "rest",
      reference: { url: thread, setup: reply },
      replica: { url: "/fixture/checkbox" },
      parts: [{ name: "Checkbox", reference: "[role=checkbox]:not([data-checked]) >> nth=0", replica: ".ui-checkbox" }],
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
    {
      slug: "link",
      state: "muted",
      reference: { url: home, setup: account },
      replica: { url: handleLink },
      parts: [{ name: "Link", reference: handle, replica: ".ui-link", ignore: ["display"] }],
    },
    {
      slug: "link",
      state: "muted-hover",
      reference: { url: home, setup: [...account, { hover: handle }, { wait: 400 }] },
      replica: { url: handleLink, setup: [{ hover: ".ui-link" }, { wait: 400 }] },
      parts: [{ name: "Link", reference: handle, replica: ".ui-link", ignore: ["display"] }],
    },
    {
      slug: "link",
      state: "muted-focus-visible",
      reference: { url: home, setup: [...account, { tabTo: handle }, { wait: 300 }] },
      replica: { url: handleLink, setup: [{ tabTo: ".ui-link" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: handle, replica: ".ui-link", ignore: ["display"] }],
    },
    {
      slug: "toggle-group",
      state: "rest",
      reference: { url: home, setup: connectors },
      parts: [
        { name: "Group", reference: pills, replica: group },
        { name: "Pressed", reference: `${pills} [aria-pressed=true]`, replica: `${group} >> .ui-toggle[data-pressed]` },
        { name: "Item", reference: `${pills} [aria-pressed=false] >> nth=0`, replica: `${group} >> .ui-toggle:not([data-pressed])` },
      ],
    },
    {
      slug: "toggle-group",
      state: "item-hover",
      reference: { url: home, setup: [...connectors, { hover: `${pills} [aria-pressed=false] >> nth=0` }, { wait: 400 }] },
      replica: { setup: [{ hover: `${group} >> .ui-toggle:not([data-pressed])` }, { wait: 400 }] },
      parts: [{ name: "Item", reference: `${pills} [aria-pressed=false] >> nth=0`, replica: `${group} >> .ui-toggle:not([data-pressed])` }],
    },
    {
      slug: "toggle-group",
      state: "pressed-focus-visible",
      reference: { url: home, setup: [...connectors, { tabTo: `${pills} [aria-pressed=true]` }, { wait: 300 }] },
      replica: { setup: [{ tabTo: `${group} >> .ui-toggle[data-pressed]` }, { wait: 300 }] },
      parts: [{ name: "Pressed", reference: `${pills} [aria-pressed=true]`, replica: `${group} >> .ui-toggle[data-pressed]` }],
    },
    {
      slug: "code-block",
      state: "rest",
      reference: { url: thread, setup: reply },
      replica: { url: "/fixture/code-block" },
      parts: [
        { name: "Card", reference: codeCard, replica: ".ui-code-block >> nth=0", ignore: ["height"] },
        { name: "Header", reference: `${codeCard} >> xpath=./*[1]`, replica: ".ui-code-block-header >> nth=0" },
        { name: "Content", reference: `${codeCard} >> pre`, replica: ".ui-code-block-content >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "collapsible",
      state: "rest",
      reference: { url: thread, setup: [...reply, { mouse: [4, 400] }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-collapsible-trigger >> nth=0" }],
    },
    {
      slug: "separator",
      state: "rest",
      reference: { url: thread, setup: reply },
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Separator", reference: "[data-testid=conversation-trace-divider] >> nth=0", replica: ".ui-separator" }],
    },
    {
      slug: "avatar",
      state: "image",
      reference: { url: home, setup: ready },
      replica: { setup: [{ waitFor: ".ui-avatar[data-size=medium] .ui-avatar-image" }] },
      parts: [{ name: "Avatar", reference: profileImage, replica: ".ui-avatar[data-size=medium] .ui-avatar-image >> nth=0", compareWidth: true, ignore: inherited }],
    },
  ],
} satisfies StyleTargets;
