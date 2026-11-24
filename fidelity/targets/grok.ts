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
const thread = "https://grok.com/c/55703029-b377-4013-bd30-7414202a01bd";
const reply: Step[] = [...ready, { waitFor: "table" }, { wait: 1000 }];
const behavior: Step[] = [...settings, { click: `${dialog} [data-settings-tab=behavior]` }, { wait: 900 }];
const dataControls: Step[] = [...settings, { click: `${dialog} [data-settings-tab=data]` }, { wait: 900 }];
const account: Step[] = [...settings, { click: `${dialog} [data-settings-tab=account]` }, { wait: 900 }];
const connectors: Step[] = [...settings, { click: `${dialog} [data-settings-tab=connectors]` }, { wait: 900 }];
const handle = `${dialog} a[href^='https://x.com/']`;
const handleLink = "/fixture/link?variant=muted&href=%23&children=%40acme";
const pills = `${dialog} [role=group][aria-label='App categories']`;
const codeCard = "[data-code-card] >> nth=0";
const group = ".ui-toggle-group-group[data-variant=default] >> nth=0";
const composerForm = "form[data-composer]";
const blur: Step = { evaluate: "document.activeElement && document.activeElement.blur()" };
const suggestionRow = "[data-slot=composer-suggestion] >> nth=0";
const modelTrigger = "#model-select-trigger";
const thoughtToggle = "[data-testid=conversation-thought-toggle]";
const sourcesToggle = "[data-testid=conversation-response-sources]";
const bashCard = "[data-code-card] >> nth=1";
const profileImage = "[aria-label^='Account menu for'] img";
const sending = `${dialog} section:has(> h3:text-is("Sending"))`;
const voice = `${dialog} section:has(> h3:text-is("Voice"))`;
const spec = (value: object) => encodeURIComponent(JSON.stringify(value));
const behaviorSections = [
  {
    title: "Sending",
    rows: [
      { label: "Require ⌘Enter to Submit", control: { type: "switch" } },
      { label: "Auto-Scroll", hint: "Follow each reply to the bottom as it streams. Turn off to keep your message at the top.", control: { type: "switch", on: true } },
    ],
  },
  {
    title: "Voice",
    rows: [
      { label: "Voice", control: { type: "select", value: "Ara" } },
      { label: "Speed", control: { type: "select", value: "Normal" } },
      { label: "Personality", control: { type: "select", value: "Assistant" } },
      { label: "Dictation Refinement", hint: "How much Grok refines your speech-to-text transcriptions", control: { type: "select", value: "Tidy up" } },
    ],
    footer: { hint: "Changes apply from Grok's next reply, even during a call." },
  },
];
const settingsPage = `/fixture/settings?spec=${spec({ width: 662, sections: behaviorSections })}`;
const dangerPage = `/fixture/settings?spec=${spec({
  width: 662,
  sections: [
    {
      title: "Data",
      variant: "danger",
      rows: [
        { label: "Deleted Conversations", hint: "View and restore conversations that you have deleted." },
        { label: "Delete All Conversations", hint: "Delete all of your conversation data.", control: { type: "button", label: "Delete All", variant: "outline" } },
        { label: "Delete All Imagine Data", hint: "Delete all of your Imagine posts, conversations and projects.", control: { type: "button", label: "Delete All", variant: "outline" } },
      ],
    },
  ],
})}`;
const navItems = ["Account", "Appearance", "Behavior", "Notifications", "Customize", "Connect Apps", "Skills", "Automations", "Bots", "Data Controls", "Billing", "Usage"];
const layoutPage = `/fixture/settings-layout?spec=${spec({
  height: 608,
  title: "Behavior",
  nav: [{ items: navItems.map((label) => ({ label, active: label === "Behavior" })) }],
  sections: behaviorSections,
})}`;
const labelPage = `/fixture/settings-layout?spec=${spec({ height: 320, nav: [{ label: "Bots", items: [{ label: "Assistant" }, { label: "Training" }] }], sections: [] })}`;
const navItem = (label: string) => `.ui-settings-layout-nav-item:text-is("${label}")`;
const box = ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "outline-width", "outline-style", "outline-color", "outline-offset", "background-color", "transition"];
const labelText = ["font-size", "line-height", "letter-spacing"];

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
      slug: "settings",
      state: "behavior",
      reference: { url: home, setup: behavior },
      replica: { url: settingsPage },
      parts: [
        { name: "Root", reference: `${dialog} [role=region] > [data-settings-stack]`, replica: ".ui-settings" },
        { name: "Section", reference: sending, replica: ".ui-settings-section:first-child" },
        { name: "Section title", reference: `${sending} > h3`, replica: ".ui-settings-section:first-child .ui-settings-title" },
        { name: "Group", reference: `${sending} > [data-settings-stack]`, replica: ".ui-settings-section:first-child .ui-settings-group" },
        { name: "Row", reference: `${sending} [data-settings-row] >> nth=0`, replica: ".ui-settings-section:first-child .ui-settings-row:first-child" },
        { name: "First edge", reference: `${sending} [data-settings-row] >> nth=0::before`, replica: ".ui-settings-section:first-child .ui-settings-row:first-child::before" },
        { name: "Middle edge", reference: `${voice} [data-settings-row] >> nth=1::before`, replica: ".ui-settings-section:nth-child(2) .ui-settings-row:nth-child(2)::before" },
        { name: "Last row", reference: `${sending} [data-settings-row]:last-child`, replica: ".ui-settings-section:first-child .ui-settings-row:last-child" },
        { name: "Last edge", reference: `${sending} [data-settings-row]:last-child::before`, replica: ".ui-settings-section:first-child .ui-settings-row:last-child::before" },
        { name: "Text", reference: `${sending} [data-settings-row]:last-child [data-settings-row-text]`, replica: ".ui-settings-section:first-child .ui-settings-row:last-child .ui-settings-text" },
        { name: "Label", reference: `${sending} [data-settings-row-text] > span:text-is("Auto-Scroll")`, replica: '.ui-settings-label:text-is("Auto-Scroll")' },
        { name: "Hint", reference: `${sending} [data-settings-row-text] > span:nth-child(2)`, replica: ".ui-settings-section:first-child .ui-settings-hint" },
        { name: "Footer", reference: `${voice} > p`, replica: ".ui-settings-footer" },
      ],
    },
    {
      slug: "settings",
      state: "danger",
      reference: { url: home, setup: dataControls },
      replica: { url: dangerPage },
      parts: [
        { name: "Row", reference: `${dialog} [data-settings-row]:has(button:has-text("Delete All"))`, replica: ".ui-settings-group[data-variant=danger] .ui-settings-row:nth-child(2)" },
        { name: "Button", reference: `${dialog} [data-settings-row] button:has-text("Delete All")`, replica: ".ui-settings-group[data-variant=danger] .ui-button" },
      ],
    },
    {
      slug: "settings-layout",
      state: "behavior",
      reference: { url: home, setup: behavior },
      replica: { url: layoutPage },
      parts: [
        { name: "Root", reference: dialog, replica: ".ui-settings-layout", ignore: ["box-shadow", "transition"] },
        { name: "Nav", reference: `${dialog} nav[aria-label="Settings sections"]`, replica: ".ui-settings-layout-nav" },
        { name: "Nav group", reference: `${dialog} [data-slot=sidebar-scrolling-content] > div`, replica: ".ui-settings-layout-nav-group" },
        { name: "Nav item", reference: `${dialog} [data-settings-tab=appearance]`, replica: navItem("Appearance"), ignore: labelText },
        { name: "Nav item text", reference: `${dialog} [data-settings-tab=appearance] [data-sidebar-item-label]`, replica: navItem("Appearance"), ignore: box },
        { name: "Active", reference: `${dialog} [data-settings-tab=behavior]`, replica: navItem("Behavior"), ignore: labelText },
        { name: "Active text", reference: `${dialog} [data-settings-tab=behavior] [data-sidebar-item-label]`, replica: navItem("Behavior"), ignore: box },
        { name: "Header", reference: `${dialog} [data-settings-shell] header > div:first-child`, replica: ".ui-settings-layout-header" },
        { name: "Title", reference: `${dialog} [data-settings-shell] header h1`, replica: ".ui-settings-layout-title" },
        { name: "Content", reference: `${dialog} [data-settings-scroll-viewport] > div > div`, replica: ".ui-settings-layout-content", ignore: ["height"] },
      ],
    },
    {
      slug: "settings-layout",
      state: "nav-label",
      reference: { url: home, setup: ready },
      replica: { url: labelPage },
      parts: [
        { name: "Nav label", reference: "#app-sidebar button:has(> span:text-is('Bots'))", replica: ".ui-settings-layout-nav-label", ignore: ["padding-left", "padding-right", ...labelText, "font-weight", "transition"] },
        { name: "Nav label text", reference: "#app-sidebar button > span:text-is('Bots')", replica: ".ui-settings-layout-nav-label", ignore: box },
      ],
    },
    {
      slug: "settings-layout",
      state: "nav-hover",
      reference: { url: home, setup: behavior },
      replica: { url: layoutPage },
      force: ["hover"],
      parts: [{ name: "Nav item", reference: `${dialog} [data-settings-tab=appearance]`, replica: navItem("Appearance"), ignore: labelText }],
    },
    {
      slug: "settings-layout",
      state: "nav-focus-visible",
      reference: { url: home, setup: [...behavior, { tabTo: `${dialog} [data-settings-tab=appearance]` }, { wait: 300 }] },
      replica: { url: layoutPage, setup: [{ tabTo: navItem("Appearance") }, { wait: 300 }] },
      parts: [{ name: "Nav item", reference: `${dialog} [data-settings-tab=appearance]`, replica: navItem("Appearance"), ignore: labelText }],
    },
    {
      slug: "settings-layout",
      state: "nav-focus-pointer",
      reference: { url: home, setup: [...behavior, { click: `${dialog} [data-settings-tab=behavior]` }, { mouse: [4, 4] }, { wait: 300 }] },
      replica: { url: layoutPage, setup: [{ click: navItem("Behavior") }, { mouse: [4, 4] }, { wait: 300 }] },
      parts: [{ name: "Active", reference: `${dialog} [data-settings-tab=behavior]`, replica: navItem("Behavior"), ignore: labelText }],
    },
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
      replica: { url: "/fixture/tabs?variant=nav", setup: [{ tabTo: ".ui-tabs-tab[data-active]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: `${dialog} [data-settings-tab][aria-current=true]`, replica: ".ui-tabs-tab[data-active]" }],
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
      slug: "prompt-input",
      state: "rest",
      reference: { url: home, setup: [...ready, blur, { mouse: [4, 400] }, { wait: 400 }] },
      replica: { setup: [blur, { mouse: [4, 400] }, { wait: 400 }] },
      parts: [
        { name: "Composer", reference: composerForm, replica: ".ui-prompt-input >> nth=0", ignore: ["height"] },
        { name: "Field", reference: composer, replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "prompt-input",
      state: "focus-visible",
      reference: { url: home, setup: [...ready, blur, { tabTo: composer }, { wait: 400 }] },
      replica: { setup: [{ tabTo: ".ui-prompt-input-textarea >> nth=0" }, { wait: 400 }] },
      parts: [
        { name: "Composer", reference: composerForm, replica: ".ui-prompt-input >> nth=0", ignore: ["height"] },
        { name: "Field", reference: composer, replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "suggestion",
      state: "rest",
      reference: { url: home, setup: [...ready, { waitFor: suggestionRow }] },
      parts: [{ name: "Row", reference: suggestionRow, replica: ".ui-suggestion >> nth=0" }],
    },
    {
      slug: "suggestion",
      state: "hover",
      reference: { url: home, setup: [...ready, { waitFor: suggestionRow }, { hover: suggestionRow }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-suggestion >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Row", reference: suggestionRow, replica: ".ui-suggestion >> nth=0" }],
    },
    {
      slug: "suggestion",
      state: "focus-visible",
      reference: { url: home, setup: [...ready, { waitFor: suggestionRow }, { tabTo: suggestionRow }, { wait: 400 }] },
      replica: { setup: [{ tabTo: ".ui-suggestion >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Row", reference: suggestionRow, replica: ".ui-suggestion >> nth=0" }],
    },
    {
      slug: "model-selector",
      state: "rest",
      reference: { url: home, setup: [...ready, { mouse: [4, 400] }] },
      parts: [{ name: "Trigger", reference: modelTrigger, replica: ".ui-model-selector-trigger >> nth=0" }],
    },
    {
      slug: "model-selector",
      state: "hover",
      reference: { url: home, setup: [...ready, { hover: modelTrigger }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-model-selector-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: modelTrigger, replica: ".ui-model-selector-trigger >> nth=0" }],
    },
    {
      slug: "model-selector",
      state: "focus-visible",
      reference: { url: home, setup: [...ready, { tabTo: modelTrigger }, { wait: 400 }] },
      replica: { setup: [{ tabTo: ".ui-model-selector-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: modelTrigger, replica: ".ui-model-selector-trigger >> nth=0" }],
    },
    {
      slug: "message",
      state: "user",
      reference: { url: thread, setup: reply },
      parts: [{ name: "Bubble", reference: "[data-testid=user-message] >> nth=0", replica: ".ui-message[data-from=user] .ui-message-content >> nth=0", ignore: ["height"] }],
    },
    {
      slug: "reasoning",
      state: "rest",
      reference: { url: thread, setup: [...reply, { mouse: [4, 400] }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-reasoning-trigger >> nth=0" }],
    },
    {
      slug: "reasoning",
      state: "hover",
      reference: { url: thread, setup: [...reply, { hover: thoughtToggle }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-reasoning-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-reasoning-trigger >> nth=0" }],
    },
    {
      slug: "reasoning",
      state: "focus-visible",
      reference: { url: thread, setup: [...reply, { tabTo: thoughtToggle }, { wait: 400 }] },
      replica: { setup: [{ tabTo: ".ui-reasoning-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-reasoning-trigger >> nth=0" }],
    },
    {
      slug: "chain-of-thought",
      state: "rest",
      reference: { url: thread, setup: [...reply, { mouse: [4, 400] }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-chain-of-thought-trigger >> nth=0" }],
    },
    {
      slug: "chain-of-thought",
      state: "hover",
      reference: { url: thread, setup: [...reply, { hover: thoughtToggle }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-chain-of-thought-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-chain-of-thought-trigger >> nth=0" }],
    },
    {
      slug: "chain-of-thought",
      state: "focus-visible",
      reference: { url: thread, setup: [...reply, { tabTo: thoughtToggle }, { wait: 400 }] },
      replica: { setup: [{ tabTo: ".ui-chain-of-thought-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-chain-of-thought-trigger >> nth=0" }],
    },
    {
      slug: "collapsible",
      state: "rest",
      reference: { url: thread, setup: [...reply, { mouse: [4, 400] }] },
      parts: [{ name: "Trigger", reference: thoughtToggle, replica: ".ui-collapsible-trigger >> nth=0" }],
    },
    {
      slug: "sources",
      state: "rest",
      reference: { url: thread, setup: [...reply, { mouse: [4, 400] }] },
      parts: [{ name: "Trigger", reference: sourcesToggle, replica: ".ui-sources-trigger >> nth=0" }],
    },
    {
      slug: "sources",
      state: "hover",
      reference: { url: thread, setup: [...reply, { hover: sourcesToggle }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-sources-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: sourcesToggle, replica: ".ui-sources-trigger >> nth=0" }],
    },
    {
      slug: "sources",
      state: "focus-visible",
      reference: { url: thread, setup: [...reply, { tabTo: sourcesToggle }, { wait: 400 }] },
      replica: { setup: [{ tabTo: ".ui-sources-trigger >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: sourcesToggle, replica: ".ui-sources-trigger >> nth=0" }],
    },
    {
      slug: "separator",
      state: "rest",
      reference: { url: thread, setup: reply },
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Separator", reference: "[data-testid=conversation-trace-divider] >> nth=0", replica: ".ui-separator" }],
    },
    {
      slug: "terminal",
      state: "rest",
      reference: { url: thread, setup: reply },
      parts: [
        { name: "Card", reference: bashCard, replica: ".ui-terminal >> nth=0", ignore: ["height"] },
        { name: "Header", reference: `${bashCard} >> xpath=./*[1]`, replica: ".ui-terminal-header >> nth=0" },
      ],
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
