import type { Step, StyleTargets } from "../lib/types.ts";

const search = 'button[aria-label="Search"][data-variant="ghost"][data-size="md"]';
const mode = 'button[aria-label^="Switch mode"][data-variant="ghost"][data-size="lg"]';
const themes = ["light" as const];
const gutter = ["padding-left", "padding-right"];

const away: Step[] = [{ evaluate: "document.activeElement?.blur()" }, { mouse: [1600, 1000] }, { wait: 300 }];
const page = (name: string): Step[] => [
  { waitFor: 'button[aria-label="Open profile menu"]' },
  { click: 'button[aria-label="Open profile menu"]' },
  { waitFor: '[role=menuitem]:has-text("Settings")' },
  { click: '[role=menuitem]:has-text("Settings")' },
  { waitFor: `button[aria-label="${name}"]` },
  { click: `button[aria-label="${name}"]` },
  { waitFor: "h1.heading-xl" },
  { wait: 1200 },
  ...away,
];
const account = page("Account");
const general = page("General");
const personalization = page("Personalization");

const row = (label: string) => `div[class*="@container/settings-row"]:has(div:text-is("${label}"))`;
const details = 'section:has(div:text-is("Details"))';
const deleteButton = 'button:text-is("Delete")';
const selectTrigger = 'main button[aria-haspopup=menu]:has-text("Never") >> nth=0';
const switchOff = 'main [role=switch][aria-label="Prevent sleep while running"]';
const learnMore = 'main a:has-text("Learn more") >> nth=0';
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
      parts: [
        { name: "Switch", reference: switchOff, replica: ".ui-switch", ignore: trackOnly },
        { name: "Track", reference: `${switchOff} > span`, replica: ".ui-switch" },
      ],
    },
    {
      slug: "switch",
      themes,
      state: "off-focus-visible",
      reference: { setup: [...general, { tabTo: switchOff }, { wait: 400 }] },
      replica: { url: "/fixture/switch?aria-label=Setting", setup: [{ tabTo: ".ui-switch" }, { wait: 400 }] },
      parts: [
        { name: "Switch", reference: switchOff, replica: ".ui-switch", ignore: trackOnly },
        { name: "Track", reference: `${switchOff} > span`, replica: ".ui-switch", ignore: ["box-shadow"] },
      ],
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
  ],
} satisfies StyleTargets;
