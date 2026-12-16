import type { Step, StyleTargets } from "../lib/types.ts";

const search = 'button[aria-label="Search"][data-variant="ghost"][data-size="md"]';
const mode = 'button[aria-label^="Switch mode"][data-variant="ghost"][data-size="lg"]';
const themes = ["light" as const];
const gutter = ["padding-left", "padding-right"];

const away: Step[] = [{ evaluate: "document.activeElement?.blur()" }, { mouse: [1600, 1000] }, { wait: 300 }];
const navButton = (name: string) => `div[class*="group/nav-list"] button[aria-label="${name}"]`;
const page = (name: string): Step[] => [
  { waitFor: 'button[aria-label="Open profile menu"]:not([aria-busy=true])' },
  { click: 'button[aria-label="Open profile menu"]' },
  { waitFor: '[role=menuitem]:has-text("Settings")' },
  { click: '[role=menuitem]:has-text("Settings")' },
  { waitFor: navButton(name) },
  { click: navButton(name) },
  { waitFor: "h1.heading-xl" },
  { wait: 1200 },
  ...away,
];
const editor = '[contenteditable=true][data-codex-composer="true"]';
const home: Step[] = [{ press: "Escape" }, { wait: 1200 }, { press: "Escape" }, { waitFor: editor }, { wait: 1200 }, ...away];
const composerBody = 'div[class*="ComposerLayoutBody"]';
const addFiles = 'button[aria-label="Add files and more"]';
const modelTrigger = 'button[aria-haspopup=menu]:has([class*="ModelPickerTriggerContent"])';
const modelPopup = '[role=menu]:has([aria-label="Select model"])';
const modelOpen: Step[] = [{ focus: modelTrigger }, { press: "Enter" }, { waitFor: modelPopup }, { wait: 700 }];
const account = page("Account");
const general = page("General");
const personalization = page("Personalization");
const shortcuts = page("Keyboard shortcuts");
const usage = page("Usage");
const dataControls = page("Data controls");

const row = (label: string) => `div[class*="@container/settings-row"]:has(div:text-is("${label}"))`;
const details = 'section:has(div:text-is("Details"))';
const deleteButton = 'button:text-is("Delete")';
const selectTrigger = 'main button[aria-haspopup=menu]:has-text("Never") >> nth=0';
const switchOff = 'main [role=switch][aria-label="Prevent sleep while running"]';
const learnMore = 'main a:has-text("Learn more") >> nth=0';
const switchOn = 'main [role=switch][aria-label="Enable ChatGPT memory"]';
const switchLocked = 'main [role=switch][aria-label="Default permissions are always shown"]';
const switchParts = (sw: string) => [
  { name: "Switch", reference: sw, replica: ".ui-switch", ignore: trackOnly },
  { name: "Track", reference: `${sw} > span`, replica: ".ui-switch" },
  { name: "Thumb", reference: `${sw} > span > span`, replica: ".ui-switch-thumb", ignore: ["transition"] },
];
const closeSelect = 'main button[aria-haspopup=menu]:has-text("Close shortcut only")';
const menuPopup = "[data-radix-popper-content-wrapper] [role=menu]";
const menuOpen: Step[] = [{ focus: closeSelect }, { press: "Enter" }, { waitFor: menuPopup }, { wait: 600 }];
const tabActive = "main [role=tab][aria-selected=true]";
const tabIdle = "main [role=tab][aria-selected=false] >> nth=0";
const segments = 'main [role=group][aria-label="Usage sections"]';
const segmentOn = `${segments} button[aria-pressed=true]`;
const segmentOff = `${segments} button[aria-pressed=false] >> nth=0`;
const tabsParts = [
  { name: "List", reference: "main [role=tablist]", replica: ".ui-tabs-list", ignore: ["width", "height"] },
  { name: "Active", reference: tabActive, replica: ".ui-tabs-tab[data-selected]", ignore: ["width"] },
  { name: "Tab", reference: tabIdle, replica: ".ui-tabs-tab:not([data-selected]) >> nth=0", ignore: ["width"] },
];
const segmentParts = [
  { name: "Group", reference: segments, replica: ".ui-toggle-group-group >> nth=0", ignore: ["width", "height"] },
  { name: "Pressed", reference: segmentOn, replica: ".ui-toggle-group-group >> nth=0 >> .ui-toggle[data-pressed]", ignore: ["width"] },
  { name: "Item", reference: segmentOff, replica: ".ui-toggle-group-group >> nth=0 >> .ui-toggle:not([data-pressed]) >> nth=0", ignore: ["width"] },
];
const language = 'main button[aria-haspopup=dialog]:has-text("Auto detect")';
const languagePopup = "[data-radix-popper-content-wrapper] [role=dialog]";
const languageOpen: Step[] = [{ click: language }, { waitFor: `${languagePopup} [role=listbox]` }, { wait: 600 }];
const usageRail = 'button[aria-label="Usage"][data-size]';
const tooltip = "div[role=tooltip][class*=Tooltip]";
const codexDialog = "div.codex-dialog[role=dialog]";
const dialogOpen: Step[] = [...dataControls, { click: 'main button[aria-haspopup=dialog]:text-is("Reset")' }, { waitFor: codexDialog }, { wait: 900 }];
const kbd = 'main kbd:text-is("⌘N")';
const manage = 'main button:text-is("Manage")';
const git = page("Git");
const branchPrefix = 'main input[aria-label="Branch prefix"]';
const commitInstructions = 'main textarea[aria-label="Commit instructions"]';
const inputUrl = "/fixture/input?defaultValue=codex%2F&placeholder=codex%2F";
const textareaUrl = "/fixture/textarea?placeholder=Add%20commit%20instructions";
const browserTable: Step[] = [
  ...page("Browser"),
  { evaluate: "document.querySelectorAll('main table td').forEach((cell) => { const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT); while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) walker.currentNode.nodeValue = 'example.com'; })" },
  { evaluate: "document.querySelector('main table').scrollIntoView({ block: 'center' })" },
  { wait: 500 },
];
const tableParts = [
  { name: "Head", reference: "main table th >> nth=1", replica: ".demo-stage >> nth=0 >> .ui-table-head >> nth=1", ignore: ["width", "height"] },
  { name: "First cell", reference: "main table tbody tr >> nth=0 >> td >> nth=0", replica: ".demo-stage >> nth=0 >> .ui-table-body .ui-table-row >> nth=0 >> .ui-table-cell >> nth=0", ignore: ["width", "height"] },
  { name: "Cell", reference: "main table tbody tr >> nth=0 >> td >> nth=1", replica: ".demo-stage >> nth=0 >> .ui-table-body .ui-table-row >> nth=0 >> .ui-table-cell >> nth=1", ignore: ["width", "height"] },
];
const navLink = 'button[aria-label="General"]';
const navActive = "button[aria-current=page]";
const selectParts = [
  { name: "Trigger", reference: selectTrigger, replica: ".ui-select-trigger" },
  { name: "Chevron", reference: `${selectTrigger} >> svg`, replica: ".ui-select-trigger::after", ignore: ["background-color", "color"] },
];
const fixture = (slug: string, spec: unknown) => `/fixture/${slug}?spec=${encodeURIComponent(JSON.stringify(spec))}`;
const detailsSection = {
  title: "Details",
  rows: [
    { label: "Plan", hint: "The plan for your current workspace", control: { type: "text", value: "Pro" } },
    { label: "Age", hint: "The age range used to apply account protections", control: { type: "text", value: "18 or older" } },
  ],
};
const dangerSection = {
  variant: "danger",
  rows: [{ label: "Delete account", hint: "Permanently delete your account and its data", control: { type: "button", label: "Delete", variant: "danger" } }],
};
const settingsSpec = fixture("settings", { width: 728, sections: [detailsSection] });
const dangerSpec = fixture("settings", { width: 728, sections: [dangerSection] });
const manageSpec = fixture("settings", {
  width: 728,
  sections: [{ rows: [{ label: "Memory summary", hint: "View an overview of what ChatGPT has learned about you", control: { type: "button", label: "Manage", variant: "secondary" } }] }],
});
const layoutSpec = fixture("settings-layout", {
  height: 720,
  title: "Account",
  description: "Review your account details",
  nav: [
    { label: "Account", items: [{ label: "Account", active: true }, { label: "Parental controls" }, { label: "Trusted contact" }, { label: "Billing" }, { label: "Usage" }] },
    { label: "App", items: [{ label: "General" }, { label: "Appearance" }, { label: "Notifications" }, { label: "Voice" }, { label: "Configuration" }] },
  ],
  sections: [detailsSection],
});

const radii = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];
const paddings = ["padding-top", "padding-right", "padding-bottom", "padding-left"];
const surfaceOnly = ["width", "height", ...paddings, "row-gap", "column-gap", "transition"];
const textOnly = ["height", "min-height", ...paddings, ...radii, "background-color", "box-shadow", "outline-style", "outline-width", "outline-color", "outline-offset", "transition"];
const boxOnly = ["color", "font-size", "font-weight", "line-height"];
const trackOnly = [...radii, "background-color", "transition"];
const inherited = ["height", "font-weight", "line-height"];
const navItem = (name: string, reference: string, replica: string) => [
  { name, reference, replica, ignore: boxOnly },
  { name: `${name} Text`, reference: `${reference} > div`, replica, ignore: textOnly },
];
const navParts = [
  { name: "Nav", reference: 'div:has(> div[class*="group/nav-section"])', replica: ".ui-settings-layout-nav", ignore: ["background-color", "height", "box-shadow"] },
  { name: "Nav List", reference: 'div[class*="group/nav-section"]:has(div:text-is("App")) > div[class*="group/nav-list"]', replica: ".ui-settings-layout-nav-group >> nth=1", ignore: ["height"] },
  { name: "Nav Label", reference: 'div[class*="group/nav-section-title"]:has(div:text-is("App"))', replica: ".ui-settings-layout-nav-label >> nth=1", ignore: boxOnly },
  { name: "Nav Label Text", reference: 'div[class*="group/nav-section-title"] > div:text-is("App")', replica: ".ui-settings-layout-nav-label >> nth=1", ignore: textOnly },
];
const layoutParts = [
  ...navParts,
  ...navItem("Nav Item", navLink, '.ui-settings-layout-nav-item:text-is("General")'),
  ...navItem("Nav Active", navActive, ".ui-settings-layout-nav-item[data-active]"),
  { name: "Header", reference: 'div[class*="titleContent"]', replica: ".ui-settings-layout-header" },
  { name: "Title", reference: "h1.heading-xl", replica: ".ui-settings-layout-title" },
  { name: "Description", reference: "h1.heading-xl + div", replica: ".ui-settings-layout-description" },
];
const composerParts = [
  { name: "Body", reference: composerBody, replica: ".ui-prompt-input", ignore: ["width", "height"] },
  { name: "Editor", reference: '[class*="ContainedEditor"]', replica: ".ui-prompt-input-textarea", ignore: ["width", "height"] },
  { name: "Footer", reference: 'div[class*="ComposerLayoutFooter"]', replica: ".ui-prompt-input-footer", ignore: ["width", "height", "row-gap", "column-gap"] },
  { name: "Tool Button", reference: addFiles, replica: ".ui-prompt-input-tools .ui-prompt-input-button >> nth=0" },
  { name: "Model Trigger", reference: modelTrigger, replica: ".ui-prompt-input-actions .ui-model-selector-trigger", ignore: ["width", "color"] },
];
const modelParts = [{ name: "Trigger", reference: modelTrigger, replica: ".ui-model-selector-trigger >> nth=0", ignore: ["width", "color"] }];

export default {
  style: "codex",
  source: "Codex for Mac",
  platform: "desktop",
  theme: { mode: "media" },
  desktop: {
    app: "Codex",
    executable: "/Applications/ChatGPT.app/Contents/MacOS/ChatGPT",
    page: "index.html",
  },
  targets: [
    {
      slug: "settings",
      themes,
      state: "account",
      reference: { setup: account },
      replica: { url: settingsSpec },
      parts: [
        { name: "Settings", reference: 'div[class*="settings-section-gap"]', replica: ".ui-settings", ignore: ["height"] },
        { name: "Section", reference: details, replica: ".ui-settings-section >> nth=0", ignore: ["height"] },
        { name: "Section Title", reference: `${details} > div:first-child`, replica: ".ui-settings-header >> nth=0" },
        { name: "Title", reference: 'div:text-is("Details")', replica: ".ui-settings-title >> nth=0" },
        { name: "Group", reference: `${details} > div > div`, replica: ".ui-settings-group >> nth=0", ignore: ["height"] },
        { name: "Row", reference: row("Plan"), replica: ".ui-settings-row >> nth=0" },
        { name: "Text", reference: `${row("Plan")} > div:first-child > div`, replica: ".ui-settings-text >> nth=0" },
        { name: "Label", reference: 'div:text-is("Plan")', replica: ".ui-settings-label >> nth=0" },
        { name: "Hint", reference: 'div:text-is("The plan for your current workspace")', replica: ".ui-settings-hint >> nth=0" },
        { name: "Control", reference: `${row("Plan")} > div:last-child`, replica: ".ui-settings-control >> nth=0" },
        { name: "Value", reference: `${row("Plan")} > div:last-child > span`, replica: ".ui-settings-control >> nth=0 >> span" },
      ],
    },
    {
      slug: "settings",
      themes,
      state: "danger",
      reference: { setup: account },
      replica: { url: dangerSpec },
      parts: [
        { name: "Row", reference: row("Delete account"), replica: ".ui-settings-group[data-variant=danger] .ui-settings-row" },
        { name: "Danger Button", reference: deleteButton, replica: ".ui-settings-group[data-variant=danger] .ui-button" },
      ],
    },
    {
      slug: "settings-layout",
      themes,
      state: "account",
      reference: { setup: account },
      replica: { url: layoutSpec },
      parts: layoutParts,
    },
    {
      slug: "settings-layout",
      themes,
      state: "item-hover",
      reference: { setup: [...account, { hover: navLink }, { wait: 400 }] },
      replica: { url: layoutSpec, setup: [{ hover: '.ui-settings-layout-nav-item:text-is("General")' }, { wait: 400 }] },
      parts: navItem("Nav Item", navLink, '.ui-settings-layout-nav-item:text-is("General")'),
    },
    {
      slug: "settings-layout",
      themes,
      state: "item-focus-visible",
      reference: { setup: [...account, { tabTo: navLink }, { wait: 400 }] },
      replica: { url: layoutSpec, setup: [{ tabTo: '.ui-settings-layout-nav-item:text-is("General")' }, { wait: 400 }] },
      parts: navItem("Nav Item", navLink, '.ui-settings-layout-nav-item:text-is("General")'),
    },
    {
      slug: "settings-layout",
      themes,
      state: "item-focus-pointer",
      reference: { setup: [...account, { click: navActive }, { wait: 600 }, { mouse: [1600, 1000] }, { wait: 300 }] },
      replica: { url: layoutSpec, setup: [{ click: ".ui-settings-layout-nav-item[data-active]" }, { mouse: [1270, 10] }, { wait: 400 }] },
      parts: navItem("Nav Active", navActive, ".ui-settings-layout-nav-item[data-active]"),
    },
    {
      slug: "button",
      themes,
      state: "danger-focus-visible",
      reference: { setup: [...account, { tabTo: deleteButton }, { wait: 400 }] },
      replica: { url: dangerSpec, setup: [{ tabTo: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: deleteButton, replica: ".ui-button" }],
    },
    {
      slug: "select",
      themes,
      state: "trigger",
      reference: { setup: general },
      replica: { url: "/fixture/select" },
      parts: selectParts,
    },
    {
      slug: "select",
      themes,
      state: "trigger-focus-visible",
      reference: { setup: [...general, { tabTo: selectTrigger }, { wait: 400 }] },
      replica: { url: "/fixture/select", setup: [{ tabTo: ".ui-select-trigger" }, { wait: 400 }] },
      parts: selectParts,
    },
    {
      slug: "switch",
      themes,
      state: "off",
      reference: { setup: general },
      replica: { url: "/fixture/switch?aria-label=Setting" },
      parts: switchParts(switchOff),
    },
    {
      slug: "switch",
      themes,
      state: "off-focus-visible",
      reference: { setup: [...general, { tabTo: switchOff }, { wait: 400 }] },
      replica: { url: "/fixture/switch?aria-label=Setting", setup: [{ tabTo: ".ui-switch" }, { wait: 400 }] },
      parts: switchParts(switchOff).map((part) => (part.name === "Track" ? { ...part, ignore: ["box-shadow"] } : part)),
    },
    {
      slug: "link",
      themes,
      state: "default",
      reference: { setup: personalization },
      replica: { url: "/fixture/link?href=%23&children=Learn%20more" },
      parts: [{ name: "Link", reference: learnMore, replica: ".ui-link", ignore: inherited }],
    },
    {
      slug: "link",
      themes,
      state: "focus-visible",
      reference: { setup: [...personalization, { tabTo: learnMore }, { wait: 400 }] },
      replica: { url: "/fixture/link?href=%23&children=Learn%20more", setup: [{ tabTo: ".ui-link" }, { wait: 400 }] },
      parts: [{ name: "Link", reference: learnMore, replica: ".ui-link", ignore: inherited }],
    },
    {
      slug: "button",
      themes,
      state: "ghost-icon",
      reference: { setup: [{ waitFor: search }] },
      replica: { url: "/fixture/button?variant=ghost&size=small&iconOnly=true&aria-label=Search&children=%E2%8C%95" },
      parts: [{ name: "Button", reference: search, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "ghost-icon-hover",
      reference: { setup: [{ waitFor: search }] },
      replica: { url: "/fixture/button?variant=ghost&size=small&iconOnly=true&aria-label=Search&children=%E2%8C%95" },
      force: ["hover"],
      parts: [{ name: "Button", reference: search, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "ghost",
      reference: { setup: [{ waitFor: mode }] },
      replica: { url: "/fixture/button?variant=ghost&size=medium&children=Codex" },
      parts: [{ name: "Button", reference: mode, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      themes,
      state: "ghost-hover",
      reference: { setup: [{ waitFor: mode }] },
      replica: { url: "/fixture/button?variant=ghost&size=medium&children=Codex" },
      force: ["hover"],
      parts: [{ name: "Button", reference: mode, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "switch",
      themes,
      state: "off-hover",
      reference: { setup: [...general, { hover: switchOff }, { wait: 400 }] },
      replica: { url: "/fixture/switch?aria-label=Setting", setup: [{ hover: ".ui-switch" }, { wait: 400 }] },
      parts: switchParts(switchOff),
    },
    {
      slug: "switch",
      themes,
      state: "on",
      reference: { setup: personalization },
      replica: { url: "/fixture/switch?aria-label=Setting&defaultChecked=true" },
      parts: switchParts(switchOn),
    },
    {
      slug: "switch",
      themes,
      state: "on-disabled",
      reference: { setup: general },
      replica: { url: "/fixture/switch?aria-label=Setting&defaultChecked=true&disabled=true" },
      parts: switchParts(switchLocked).map((part) => (part.name === "Track" ? { ...part, ignore: ["opacity"] } : part)),
    },
    {
      slug: "select",
      themes,
      state: "trigger-hover",
      reference: { setup: [...general, { hover: selectTrigger }, { wait: 400 }] },
      replica: { url: "/fixture/select", setup: [{ hover: ".ui-select-trigger" }, { wait: 400 }] },
      parts: selectParts,
    },
    {
      slug: "select",
      themes,
      state: "open-highlighted",
      reference: { setup: [...general, ...menuOpen, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/select", setup: [{ focus: ".ui-select-trigger" }, { press: "Enter" }, { waitFor: ".ui-select-popup" }, { wait: 600 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [
        { name: "Popup", reference: menuPopup, replica: ".ui-select-popup", ignore: ["width", "height", ...paddings, "transition"] },
        { name: "List", reference: menuPopup, replica: ".ui-select-list", ignore: ["width", "height", ...radii, "background-color", "box-shadow", "backdrop-filter", "font-size", "font-weight", "line-height", "color"] },
        { name: "Highlighted", reference: `${menuPopup} [data-highlighted]`, replica: ".ui-select-item[data-highlighted]", ignore: ["width"] },
        { name: "Item", reference: `${menuPopup} [role=menuitemradio]:not([data-highlighted]) >> nth=0`, replica: ".ui-select-item:not([data-highlighted]) >> nth=0", ignore: ["width"] },
      ],
    },
    {
      slug: "menu",
      themes,
      state: "open-highlighted",
      reference: { setup: [...general, ...menuOpen, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [{ focus: '.ui-button:has-text("Account")' }, { press: "Enter" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [
        { name: "Popup", reference: menuPopup, replica: ".ui-menu-popup", ignore: ["width", "height", "transition"] },
        { name: "Highlighted", reference: `${menuPopup} [data-highlighted]`, replica: ".ui-menu-item[data-highlighted]", ignore: ["width"] },
        { name: "Item", reference: `${menuPopup} [role=menuitemradio]:not([data-highlighted]) >> nth=0`, replica: ".ui-menu-item:not([data-highlighted]) >> nth=0", ignore: ["width"] },
      ],
    },
    {
      slug: "kbd",
      themes,
      state: "rest",
      reference: { setup: shortcuts },
      replica: { url: "/fixture/kbd?children=%E2%8C%98N" },
      parts: [{ name: "Kbd", reference: kbd, replica: ".ui-kbd" }],
    },
    {
      slug: "button",
      themes,
      state: "secondary",
      reference: { setup: personalization },
      replica: { url: manageSpec },
      parts: [{ name: "Button", reference: manage, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "secondary-hover",
      reference: { setup: [...personalization, { hover: manage }, { wait: 400 }] },
      replica: { url: manageSpec, setup: [{ hover: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: manage, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "secondary-focus-visible",
      reference: { setup: [...personalization, { tabTo: manage }, { wait: 400 }] },
      replica: { url: manageSpec, setup: [{ tabTo: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: manage, replica: ".ui-button" }],
    },
    {
      slug: "tabs",
      themes,
      state: "rest",
      reference: { setup: usage },
      replica: { url: "/fixture/tabs" },
      parts: tabsParts,
    },
    {
      slug: "tabs",
      themes,
      state: "tab-hover",
      reference: { setup: [...usage, { hover: tabIdle }, { wait: 400 }] },
      replica: { url: "/fixture/tabs", setup: [{ hover: ".ui-tabs-tab:not([data-selected]) >> nth=0" }, { wait: 400 }] },
      parts: [tabsParts[2]],
    },
    {
      slug: "tabs",
      themes,
      state: "focus-visible",
      reference: { setup: [...usage, { tabTo: tabActive }, { wait: 400 }] },
      replica: { url: "/fixture/tabs", setup: [{ tabTo: ".ui-tabs-tab[data-selected]" }, { wait: 400 }] },
      parts: [tabsParts[1]],
    },
    {
      slug: "tabs",
      themes,
      state: "focus-pointer",
      reference: { setup: [...usage, { click: tabActive }, { wait: 400 }, { mouse: [1600, 1000] }, { wait: 300 }] },
      replica: { url: "/fixture/tabs", setup: [{ click: ".ui-tabs-tab[data-selected]" }, { mouse: [1270, 10] }, { wait: 400 }] },
      parts: [tabsParts[1]],
    },
    {
      slug: "toggle-group",
      themes,
      state: "rest",
      reference: { setup: usage },
      parts: segmentParts,
    },
    {
      slug: "toggle-group",
      themes,
      state: "item-hover",
      reference: { setup: [...usage, { hover: segmentOff }, { wait: 400 }] },
      replica: { setup: [{ hover: segmentParts[2].replica }, { wait: 400 }] },
      parts: [segmentParts[2]],
    },
    {
      slug: "toggle-group",
      themes,
      state: "focus-visible",
      reference: { setup: [...usage, { tabTo: segmentOn }, { wait: 400 }] },
      replica: { setup: [{ tabTo: segmentParts[1].replica }, { wait: 400 }] },
      parts: [segmentParts[1]],
    },
    {
      slug: "progress",
      themes,
      state: "rest",
      reference: { setup: usage },
      replica: { url: "/fixture/progress" },
      parts: [{ name: "Track", reference: "main progress", replica: ".ui-progress-track", ignore: ["width", "background-color"] }],
    },
    {
      slug: "combobox",
      themes,
      state: "trigger",
      reference: { setup: general },
      parts: [{ name: "Trigger", reference: language, replica: ".ui-combobox-trigger", ignore: ["width"] }],
    },
    {
      slug: "combobox",
      themes,
      state: "trigger-focus-visible",
      reference: { setup: [...general, { tabTo: language }, { wait: 400 }] },
      replica: { setup: [{ tabTo: ".ui-combobox-trigger" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: language, replica: ".ui-combobox-trigger", ignore: ["width"] }],
    },
    {
      slug: "combobox",
      themes,
      state: "open-highlighted",
      reference: { setup: [...general, ...languageOpen, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [{ click: ".ui-combobox-trigger" }, { waitFor: ".ui-combobox-popup" }, { wait: 600 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [
        { name: "Popup", reference: languagePopup, replica: ".ui-combobox-popup", ignore: ["width", "height", "transition"] },
        { name: "Input", reference: `${languagePopup} div:has(> input[role=combobox])`, replica: ".ui-combobox-input", ignore: ["width"] },
        { name: "Highlighted", reference: `${languagePopup} [role=listbox] [role=option][aria-selected=true]`, replica: ".ui-combobox-item[data-highlighted]", ignore: ["width"] },
        { name: "Item", reference: `${languagePopup} [role=listbox] [role=option][aria-selected=false] >> nth=0`, replica: ".ui-combobox-item:not([data-highlighted]) >> nth=0", ignore: ["width"] },
      ],
    },
    {
      slug: "popover",
      themes,
      state: "open",
      reference: { setup: [...general, ...languageOpen] },
      replica: { url: "/fixture/popover", setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: languagePopup, replica: ".ui-popover-popup", ignore: surfaceOnly }],
    },
    {
      slug: "tooltip",
      themes,
      state: "open",
      reference: { setup: [...general, { hover: usageRail }, { waitFor: tooltip }, { wait: 600 }] },
      replica: { url: "/fixture/tooltip?page", setup: [{ hover: ".demo-stage >> nth=0 >> .ui-button >> nth=0" }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: tooltip, replica: ".ui-tooltip-popup", ignore: ["width", "transition"] }],
    },
    {
      slug: "alert-dialog",
      themes,
      state: "open",
      reference: { setup: dialogOpen },
      replica: { url: "/fixture/alert-dialog", setup: [{ click: "text=Delete project" }, { waitFor: ".ui-alert-dialog-popup" }, { wait: 900 }] },
      parts: [
        { name: "Popup", reference: codexDialog, replica: ".ui-alert-dialog-popup", ignore: ["height"] },
        { name: "Title", reference: `${codexDialog} h2`, replica: ".ui-alert-dialog-title", ignore: ["width"] },
        { name: "Description", reference: `${codexDialog} p`, replica: ".ui-alert-dialog-description", ignore: ["width", "height"] },
        { name: "Backdrop", reference: "div.codex-dialog-overlay", replica: ".ui-alert-dialog-backdrop", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "dialog",
      themes,
      state: "open",
      reference: { setup: dialogOpen },
      replica: { url: "/fixture/dialog", setup: [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, { wait: 900 }] },
      parts: [
        { name: "Popup", reference: codexDialog, replica: ".ui-dialog-popup", ignore: ["height"] },
        { name: "Title", reference: `${codexDialog} h2`, replica: ".ui-dialog-title", ignore: ["width"] },
        { name: "Backdrop", reference: "div.codex-dialog-overlay", replica: ".ui-dialog-backdrop", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "input",
      themes,
      state: "rest",
      reference: { setup: git },
      replica: { url: inputUrl },
      parts: [{ name: "Input", reference: branchPrefix, replica: ".ui-input", ignore: ["width"] }],
    },
    {
      slug: "input",
      themes,
      state: "hover",
      reference: { setup: [...git, { hover: branchPrefix }, { wait: 400 }] },
      replica: { url: inputUrl, setup: [{ hover: ".ui-input" }, { wait: 400 }] },
      parts: [{ name: "Input", reference: branchPrefix, replica: ".ui-input", ignore: ["width"] }],
    },
    {
      slug: "input",
      themes,
      state: "focus-visible",
      reference: { setup: [...git, { tabTo: branchPrefix }, { wait: 400 }] },
      replica: { url: inputUrl, setup: [{ tabTo: ".ui-input" }, { wait: 400 }] },
      parts: [{ name: "Input", reference: branchPrefix, replica: ".ui-input", ignore: ["width"] }],
    },
    {
      slug: "textarea",
      themes,
      state: "rest",
      reference: { setup: git },
      replica: { url: textareaUrl },
      parts: [{ name: "Textarea", reference: commitInstructions, replica: ".ui-textarea", ignore: ["width", "height"] }],
    },
    {
      slug: "textarea",
      themes,
      state: "hover",
      reference: { setup: [...git, { hover: commitInstructions }, { wait: 400 }] },
      replica: { url: textareaUrl, setup: [{ hover: ".ui-textarea" }, { wait: 400 }] },
      parts: [{ name: "Textarea", reference: commitInstructions, replica: ".ui-textarea", ignore: ["width", "height"] }],
    },
    {
      slug: "textarea",
      themes,
      state: "focus-visible",
      reference: { setup: [...git, { tabTo: commitInstructions }, { wait: 400 }] },
      replica: { url: textareaUrl, setup: [{ tabTo: ".ui-textarea" }, { wait: 400 }] },
      parts: [{ name: "Textarea", reference: commitInstructions, replica: ".ui-textarea", ignore: ["width", "height"] }],
    },
    {
      slug: "table",
      themes,
      state: "rest",
      reference: { setup: browserTable },
      replica: { url: "/fixture/table?page" },
      parts: tableParts,
    },
    {
      slug: "text",
      themes,
      state: "heading-app",
      reference: { setup: account },
      replica: { url: "/fixture/text?variant=heading-app&children=Account" },
      parts: [{ name: "Text", reference: "h1.heading-xl", replica: ".ui-text" }],
    },
    {
      slug: "label",
      themes,
      state: "rest",
      reference: { setup: account },
      replica: { url: "/fixture/label?children=Plan" },
      parts: [{ name: "Label", reference: 'div:text-is("Plan")', replica: ".ui-label" }],
    },
    {
      slug: "prompt-input",
      themes,
      state: "rest",
      reference: { setup: home },
      replica: { url: "/fixture/prompt-input" },
      parts: composerParts,
    },
    {
      slug: "prompt-input",
      themes,
      state: "focus-visible",
      reference: { setup: [...home, { tabTo: editor }, { wait: 400 }] },
      replica: { url: "/fixture/prompt-input", setup: [{ tabTo: ".ui-prompt-input-textarea" }, { wait: 400 }] },
      parts: composerParts.slice(0, 2),
    },
    {
      slug: "model-selector",
      themes,
      state: "trigger",
      reference: { setup: home },
      replica: { url: "/fixture/model-selector" },
      parts: modelParts,
    },
    {
      slug: "model-selector",
      themes,
      state: "trigger-hover",
      reference: { setup: [...home, { hover: modelTrigger }, { wait: 400 }] },
      replica: { url: "/fixture/model-selector", setup: [{ hover: ".ui-model-selector-trigger >> nth=0" }, { wait: 400 }] },
      parts: modelParts,
    },
    {
      slug: "model-selector",
      themes,
      state: "trigger-focus-visible",
      reference: { setup: [...home, { tabTo: modelTrigger }, { wait: 400 }] },
      replica: { url: "/fixture/model-selector", setup: [{ tabTo: ".ui-model-selector-trigger >> nth=0" }, { wait: 400 }] },
      parts: modelParts,
    },
    {
      slug: "model-selector",
      themes,
      state: "open",
      reference: { setup: [...home, ...modelOpen] },
      replica: { url: "/fixture/model-selector", setup: [{ focus: ".ui-model-selector-trigger >> nth=0" }, { press: "Enter" }, { waitFor: ".ui-model-selector-popup" }, { wait: 700 }] },
      parts: [{ name: "Popup", reference: modelPopup, replica: ".ui-model-selector-popup", ignore: surfaceOnly }],
    },
  ],
} satisfies StyleTargets;
