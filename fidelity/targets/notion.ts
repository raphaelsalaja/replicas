import type { Step, StyleTargets } from "../lib/types.ts";

const settings = '[role=dialog][aria-label="Settings & members"]';
const panel = `${settings} [role=tabpanel]`;
const share = '[role=button][aria-label="Share"]';
const sharePopup = '[role=dialog]:has([role=tablist]):has-text("Copy link")';
const copyLink = '[role=button][aria-label="Copy link"] >> nth=0';
const actions = '[role=button][aria-label="Actions"]';
const actionsPopup = '[role=dialog]:has([role=listbox]):has-text("Copy link")';
const search = '[role=dialog][aria-label="Search Notion"]';
const trackOff = `${settings} div:has(> input[role=switch]:not(:checked)) >> nth=0 >> div >> nth=0`;
const thumbOff = `${settings} div:has(> input[role=switch]:not(:checked)) >> nth=0 >> div >> nth=1`;
const trackOn = `${settings} div:has(> input[role=switch]:checked) >> nth=0 >> div >> nth=0`;
const thumbOn = `${settings} div:has(> input[role=switch]:checked) >> nth=0 >> div >> nth=1`;
const ringOff = `${settings} div:has(> input[role=switch]:not(:checked)) >> nth=0`;
const addPasskey = `${panel} [role=button]:not([aria-label]):text-is("Add passkey")`;
const deleteAccount = `${panel} [role=button]:text-is("Delete my account")`;
const selectTrigger = `${settings} [role=button]:has-text("Default") >> nth=-1`;

const mask: Step = {
  evaluate: `(() => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const personal = [];
  while (walker.nextNode()) if (/[\\w.+-]+@[\\w-]+\\.\\w+|\\(You\\)|^Last edited$/.test(walker.currentNode.nodeValue.trim())) personal.push(walker.currentNode);
  for (const node of personal) { const row = node.parentElement?.parentElement; if (row) row.style.visibility = "hidden"; }
  for (const input of document.querySelectorAll("[role=tabpanel] input[type=text]")) input.style.webkitTextSecurity = "disc";
  const box = document.querySelector('[role=dialog][aria-label="Search Notion"]');
  if (!box) return;
  box.querySelector("input[role=combobox]")?.setAttribute("placeholder", "Search or ask a question");
  for (const el of box.querySelectorAll("*")) el.style.visibility = el.matches("input, [role=option]") ? "visible" : "hidden";
})()`,
};

const rest: Step[] = [{ evaluate: "document.activeElement?.blur()" }, { mouse: [700, 600] }, { wait: 300 }];
const openShare: Step[] = [...rest, { click: share }, { waitFor: sharePopup }, { wait: 500 }, mask];
const openSettings: Step[] = [
  ...rest,
  { click: ".notion-sidebar-switcher" },
  { wait: 600 },
  { click: '[role=dialog] [role=button]:has-text("Settings")' },
  { waitFor: settings },
  { wait: 800 },
  { mouse: [1350, 920] },
];
const openProfile: Step[] = [...openSettings, { click: "[data-testid=settings-tab-profile]" }, { wait: 800 }, { mouse: [1350, 920] }, mask];
const openPrefs: Step[] = [
  ...openSettings,
  { click: "[data-testid=settings-tab-user_settings]" },
  { wait: 800 },
  { evaluate: "document.activeElement?.blur()" },
  { mouse: [1350, 920] },
  { wait: 300 },
];

const openMembers: Step[] = [
  ...openSettings,
  { click: "[data-testid=settings-tab-members]" },
  { wait: 1500 },
  { evaluate: "document.activeElement?.blur()" },
  { mouse: [1350, 920] },
  { wait: 300 },
  mask,
];
const groupsTab = `${panel} [role=tab]:has-text("Groups")`;
const activeTab = `${panel} [role=tab][aria-selected=true]`;
const closeAll: Step[] = [{ press: "Escape" }, { wait: 300 }, { press: "Escape" }, { wait: 300 }, { press: "Escape" }, { wait: 300 }];
const selectPopup = '[role=dialog]:has([role=menu] [role=menuitem]:has-text("1,000,000.00"))';
const switcherSettings = '[role=dialog] div[role=button]:has([role=presentation]:text-is("Settings")) >> nth=0';
const switcherFocus = "[role=dialog] div[role=button]:focus";
const radii = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];
const itemBox = ["font-size", "line-height", "padding-top", "padding-right", "padding-bottom", "padding-left", "column-gap", "row-gap"];
const itemContent = ["min-height", "background-color", "box-shadow", ...radii, "outline-style", "outline-width", "outline-color", "outline-offset", "transition"];
const tabText = ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", ...radii, "background-color", "box-shadow", "transition"];

const prefs = `${panel} section`;
const navTab = "[data-testid=settings-tab-notifications]";
const navActive = "[data-testid=settings-tab-user_settings]";
const fixture = (slug: string, spec: unknown) => `/fixture/${slug}?spec=${encodeURIComponent(JSON.stringify(spec))}`;
const appearance = {
  title: "Appearance",
  rows: [
    { label: "Theme", hint: "Choose a theme for Notion on this device", control: { type: "select", value: "Use system setting" } },
    { label: "High contrast", hint: "Increase contrast for improved visibility", control: { type: "select", value: "Use system setting" } },
  ],
};
const settingsSpec = fixture("settings", { width: 800, sections: [appearance] });
const dangerSpec = fixture("settings", {
  width: 800,
  sections: [
    {
      title: "Devices",
      variant: "danger",
      rows: [
        {
          label: "Log out of all devices",
          hint: "Log out of active sessions on all your devices, other than this one",
          control: { type: "button", label: "Log out of all devices", variant: "danger" },
        },
      ],
    },
  ],
});
const layoutSpec = fixture("settings-layout", {
  height: 825,
  title: "Preferences",
  description: "Choose how you want Notion to look and behave",
  nav: [
    { label: "Account", items: [{ label: "Profile" }, { label: "Preferences", active: true }, { label: "Notifications" }, { label: "Mail & Calendar" }] },
    { label: "Workspace", items: [{ label: "General" }, { label: "People" }, { label: "Sidebar" }, { label: "Import" }] },
  ],
  sections: [appearance],
});
const navText = ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "background-color", "box-shadow", "outline-style", "outline-width", "outline-color", "transition"];
const navBox = ["color", "font-size", "font-weight", "line-height"];
const navItem = (name: string, reference: string, replica: string, label: string) => [
  { name, reference, replica, ignore: navBox },
  { name: `${name} Text`, reference: `${reference} div:text-is("${label}")`, replica, ignore: navText },
];
const layoutParts = [
  { name: "Surface", reference: settings, replica: ".ui-settings-layout" },
  { name: "Nav", reference: `${settings} div:has(> [role=tablist])`, replica: ".ui-settings-layout-nav", ignore: ["background-color", "height"] },
  { name: "Nav Surface", reference: `${settings} [role=presentation] > div:first-child`, replica: ".ui-settings-layout-nav", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] },
  { name: "Nav List", reference: `${settings} [role=tablist]`, replica: ".ui-settings-layout-nav", ignore: ["background-color", "height", "padding-top", "padding-right", "padding-bottom", "padding-left"] },
  { name: "Nav Group", reference: `${settings} [role=tablist] > div >> nth=0`, replica: ".ui-settings-layout-nav-group >> nth=0" },
  { name: "Nav Label", reference: `${settings} [role=tablist] div:text-is("Account")`, replica: ".ui-settings-layout-nav-label >> nth=0" },
  ...navItem("Nav Item", navTab, '.ui-settings-layout-nav-item:text-is("Notifications")', "Notifications"),
  ...navItem("Nav Active", navActive, ".ui-settings-layout-nav-item[data-active]", "Preferences"),
  { name: "Content", reference: `${panel} .notion-scroller`, replica: ".ui-settings-layout-content", ignore: ["background-color"] },
  { name: "Content Surface", reference: `${panel} > div`, replica: ".ui-settings-layout-content", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] },
  { name: "Header", reference: `${panel} header > div`, replica: ".ui-settings-layout-header" },
  { name: "Title", reference: `${panel} header div:text-is("Preferences")`, replica: ".ui-settings-layout-title" },
  { name: "Description", reference: `${panel} header div:text-is("Choose how you want Notion to look and behave")`, replica: ".ui-settings-layout-description" },
];

const chat: Step[] = [...closeAll, ...rest, { waitFor: '[aria-label="Search or ask"]' }];
const preferredName = `${panel} label:text-is("Preferred name")`;
const todoBox = 'li div:has(> input[type=checkbox][aria-labelledby^="agent-service-markdown-todo"]) >> nth=0';
const codeSurface = "div:has(> pre) >> nth=0";
const kbdHint = '[aria-label="Search or ask"] [data-sidebar-screenshot-hide] > div';
const crumb = '[role=button]:has(> div:text-is("Notion AI"))';
const modelButton = "[data-testid=agent-chat-model-button]";

const bubble = 'div[style*="min-width: 40px; min-height: 40px"] >> nth=0';
const copyResponse = '[aria-label="Copy response"] >> nth=0';
const copyTip = '[role=dialog]:text-is("Copy response")';
const worked = 'div[style*="color: var(--c-texSec)"]:text-is("Worked for 14s")';
const workedRow = 'div[style*="min-height: 20px; gap: 6px"]:has(div:text-is("Worked for 14s")) >> nth=-1';
const firstStep = 'div[style*="color: var(--c-texSec)"]:text-is("Searching for Notion templates")';
const openWorked: Step[] = [
  ...chat,
  { evaluate: `(() => { const has = [...document.querySelectorAll("div")].some((d) => d.textContent.trim() === "Searching for Notion templates"); if (!has) [...document.querySelectorAll("div")].find((d) => d.textContent.trim() === "Worked for 14s" && d.getAttribute("style")?.includes("--c-texSec"))?.click(); })()` },
  { waitFor: firstStep },
  { wait: 600 },
  { mouse: [20, 900] },
];
const citation = 'a[aria-label^="Citation:"] >> nth=-1';
const composerBox = "[data-content-editable-leaf=true][role=textbox] >> nth=-1";
const composer = 'div[style*="border-radius: 16px"]:has([data-content-editable-leaf=true][role=textbox]) >> nth=-1';
const chatCited: Step[] = [...chat, { waitFor: citation }, { wait: 400 }];

export default {
  style: "notion",
  source: "Notion for Mac 7.35.1",
  platform: "desktop",
  theme: { mode: "media" },
  desktop: {
    app: "Notion",
    executable: "/Applications/Notion.app/Contents/MacOS/Notion",
    page: "app.notion.com",
  },
  targets: [
    {
      slug: "settings",
      state: "preferences",
      reference: { setup: openPrefs },
      replica: { url: settingsSpec },
      parts: [
        { name: "Section Title", reference: `${prefs} > div:text-is("Appearance")`, replica: ".ui-settings-header >> nth=0" },
        { name: "Group", reference: `${prefs} > div:has(> div:has-text("Choose a theme for Notion")) >> nth=0`, replica: ".ui-settings-group >> nth=0" },
        { name: "Row", reference: `${prefs} > div > div:has-text("Choose a theme for Notion") >> nth=0`, replica: ".ui-settings-row >> nth=0" },
        { name: "Label", reference: `${panel} div:text-is("Theme")`, replica: ".ui-settings-label >> nth=0" },
        { name: "Hint", reference: `${panel} div:text-is("Choose a theme for Notion on this device")`, replica: ".ui-settings-hint >> nth=0" },
      ],
    },
    {
      slug: "settings",
      state: "danger",
      reference: { setup: openProfile },
      replica: { url: dangerSpec },
      parts: [
        { name: "Section Title", reference: `${panel} section > div:has(> div:text-is("Devices"))`, replica: ".ui-settings-header >> nth=0" },
        { name: "Row", reference: `${panel} section > div:has-text("Log out of active sessions")`, replica: ".ui-settings-row >> nth=0" },
        { name: "Danger Button", reference: `${panel} [role=button]:text-is("Log out of all devices")`, replica: ".ui-settings-group[data-variant=danger] .ui-button" },
      ],
    },
    {
      slug: "settings-layout",
      state: "preferences",
      reference: { setup: openPrefs },
      replica: { url: layoutSpec },
      parts: layoutParts,
    },
    {
      slug: "settings-layout",
      state: "item-hover",
      reference: { setup: [...openPrefs, { hover: navTab }, { wait: 400 }] },
      replica: { url: layoutSpec, setup: [{ hover: '.ui-settings-layout-nav-item:text-is("Notifications")' }, { wait: 400 }] },
      parts: navItem("Nav Item", navTab, '.ui-settings-layout-nav-item:text-is("Notifications")', "Notifications"),
    },
    {
      slug: "settings-layout",
      state: "item-focus-visible",
      reference: { setup: [...openPrefs, { tabTo: navTab }, { wait: 400 }] },
      replica: { url: layoutSpec, setup: [{ tabTo: '.ui-settings-layout-nav-item:text-is("Notifications")' }, { wait: 400 }] },
      parts: navItem("Nav Item", navTab, '.ui-settings-layout-nav-item:text-is("Notifications")', "Notifications"),
    },
    {
      slug: "settings-layout",
      state: "item-focus-pointer",
      reference: { setup: [...openPrefs, { click: navActive }, { mouse: [1350, 920] }, { wait: 400 }] },
      replica: { url: layoutSpec, setup: [{ click: ".ui-settings-layout-nav-item[data-active]" }, { mouse: [1270, 10] }, { wait: 400 }] },
      parts: navItem("Nav Active", navActive, ".ui-settings-layout-nav-item[data-active]", "Preferences"),
    },
    {
      slug: "button",
      state: "ghost",
      reference: { setup: [...rest, { waitFor: share }] },
      replica: { url: "/fixture/button?variant=ghost&children=Share" },
      parts: [{ name: "Button", reference: share, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: { setup: [...rest, { waitFor: share }] },
      replica: { url: "/fixture/button?variant=ghost&children=Share" },
      force: ["hover"],
      parts: [{ name: "Button", reference: share, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-icon",
      reference: { setup: [...rest, { waitFor: copyLink }] },
      replica: { url: "/fixture/button?variant=ghost&iconOnly=true&aria-label=Copy%20link&children=%E2%80%A6" },
      parts: [{ name: "Button", reference: copyLink, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=primary&size=large&children=Invite" },
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:text-is("Invite")`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=primary&size=large&children=Invite" },
      force: ["hover"],
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:text-is("Invite")`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=secondary&size=large&children=Copy%20link" },
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:has-text("Copy link") >> nth=-1`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { setup: openShare },
      replica: { url: "/fixture/button?variant=secondary&size=large&children=Copy%20link" },
      force: ["hover"],
      parts: [{ name: "Button", reference: `${sharePopup} [role=button]:has-text("Copy link") >> nth=-1`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "danger",
      reference: { setup: openProfile },
      replica: { url: "/fixture/button?variant=danger&children=Delete%20my%20account" },
      parts: [{ name: "Button", reference: `${panel} [role=button]:text-is("Delete my account")`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "danger-hover",
      reference: { setup: openProfile },
      replica: { url: "/fixture/button?variant=danger&children=Delete%20my%20account" },
      force: ["hover"],
      parts: [{ name: "Button", reference: `${panel} [role=button]:text-is("Delete my account")`, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "default",
      reference: { setup: openProfile },
      replica: { url: "/fixture/input?placeholder=Preferred%20name" },
      parts: [{ name: "Input", reference: `${panel} div:has(> input[type=text]) >> nth=0`, replica: ".ui-input" }],
    },
    {
      slug: "select",
      state: "trigger",
      reference: { setup: openSettings },
      replica: { url: "/fixture/select" },
      parts: [{ name: "Trigger", reference: `${settings} [role=button]:has-text("Default") >> nth=-1`, replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "trigger-hover",
      reference: { setup: openSettings },
      replica: { url: "/fixture/select" },
      force: ["hover"],
      parts: [{ name: "Trigger", reference: `${settings} [role=button]:has-text("Default") >> nth=-1`, replica: ".ui-select-trigger" }],
    },
    {
      slug: "switch",
      state: "off",
      reference: { setup: openSettings },
      replica: { url: "/fixture/switch?aria-label=Setting" },
      parts: [
        { name: "Track", reference: trackOff, replica: ".ui-switch" },
        { name: "Thumb", reference: thumbOff, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { setup: openSettings },
      replica: { url: "/fixture/switch?aria-label=Setting&defaultChecked=true" },
      parts: [
        { name: "Track", reference: trackOn, replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: thumbOn, replica: ".ui-switch-thumb[data-checked]" },
      ],
    },
    {
      slug: "tabs",
      state: "underline",
      reference: { setup: openShare },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: `${sharePopup} [role=tab][aria-selected=true]`, replica: ".ui-tabs-tab[data-selected]" },
        { name: "Tab", reference: `${sharePopup} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-selected])" },
        { name: "Indicator", reference: `${sharePopup} [role=tab][aria-selected=true] + div`, replica: ".ui-tabs-tab[data-selected]::after" },
      ],
    },
    {
      slug: "tabs",
      state: "tab-hover",
      reference: { setup: openShare },
      replica: { url: "/fixture/tabs" },
      force: ["hover"],
      parts: [{ name: "Tab", reference: `${sharePopup} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-selected])" }],
    },
    {
      slug: "badge",
      state: "default",
      reference: { setup: openSettings },
      replica: { url: "/fixture/badge?children=Beta" },
      parts: [{ name: "Badge", reference: `${settings} div:text-is("Beta") >> nth=0`, replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "blue",
      reference: { setup: openProfile },
      replica: { url: "/fixture/badge?variant=blue&children=Recommended" },
      parts: [{ name: "Badge", reference: `${panel} div:text-is("Recommended") >> nth=0`, replica: ".ui-badge" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { setup: [...rest, { click: actions }, { waitFor: actionsPopup }, { wait: 600 }, { mouse: [20, 900] }, mask] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 400 }] },
      parts: [
        { name: "Popup", reference: actionsPopup, replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] },
        {
          name: "Item",
          reference: `${actionsPopup} [role=option] >> nth=1`,
          replica: ".ui-menu-item:not([data-highlighted]) >> nth=1",
          ignore: ["font-size", "line-height", "padding-left", "padding-right"],
        },
        { name: "Label", reference: `${actionsPopup} [role=option] >> nth=1 >> [role=presentation]`, replica: ".ui-menu-item >> nth=1 >> .ui-menu-label", ignore: ["height"] },
      ],
    },
    {
      slug: "menu",
      state: "item-hover",
      reference: { setup: [...rest, { click: actions }, { waitFor: actionsPopup }, { wait: 600 }, { mouse: [20, 900] }, mask] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 400 }, { hover: ".ui-menu-item >> nth=1" }] },
      force: ["hover"],
      parts: [
        {
          name: "Item",
          reference: `${actionsPopup} [role=option] >> nth=1`,
          replica: ".ui-menu-item >> nth=1",
          ignore: ["font-size", "line-height", "padding-left", "padding-right"],
        },
      ],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { setup: [...rest, { hover: actions }, { waitFor: '[role=dialog]:text-is("Page settings & actions")' }, { wait: 400 }] },
      replica: { setup: [{ hover: '.demo-stage .ui-button:has(:text-is("Search"))' }, { waitFor: ".ui-tooltip-popup" }, { wait: 400 }] },
      parts: [{ name: "Popup", reference: '[role=dialog]:text-is("Page settings & actions")', replica: ".ui-tooltip-popup", ignore: ["transition"] }],
    },
    {
      slug: "popover",
      state: "share",
      reference: { setup: openShare },
      replica: { setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 400 }] },
      parts: [{ name: "Popup", reference: sharePopup, replica: ".ui-popover-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: { setup: [...rest, { press: "Meta+k" }, { waitFor: search }, { wait: 1200 }, mask] },
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette-input" }, { wait: 400 }] },
      parts: [
        { name: "Popup", reference: search, replica: ".ui-command-palette", ignore: ["height"] },
        { name: "Input", reference: `${search} input[role=combobox]`, replica: ".ui-command-palette-input", ignore: ["height"] },
        { name: "Item", reference: `${search} [role=option] >> nth=1`, replica: ".ui-command-palette-item:not([data-highlighted]) >> nth=0" },
        { name: "Highlighted", reference: `${search} [role=option] >> nth=0`, replica: ".ui-command-palette-item[data-highlighted]" },
      ],
    },
    {
      slug: "button",
      state: "ghost-focus-visible",
      reference: { setup: [...rest, { waitFor: share }, { tabTo: share }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=ghost&iconOnly=true&aria-label=Share&children=%E2%80%A6", setup: [{ tabTo: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: share, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-focus-visible",
      reference: { setup: [...openProfile, { tabTo: addPasskey }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=primary&children=Add%20passkey", setup: [{ tabTo: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: addPasskey, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "danger-focus-visible",
      reference: { setup: [...openProfile, { tabTo: deleteAccount }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=danger&children=Delete%20my%20account", setup: [{ tabTo: ".ui-button" }, { wait: 400 }] },
      parts: [{ name: "Button", reference: deleteAccount, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { setup: [...openProfile, { tabTo: `${panel} input[type=text] >> nth=0` }, { wait: 400 }] },
      replica: { url: "/fixture/input?placeholder=Preferred%20name", setup: [{ tabTo: ".ui-input" }, { wait: 400 }] },
      parts: [{ name: "Input", reference: `${panel} div:has(> input[type=text]) >> nth=0`, replica: ".ui-input" }],
    },
    {
      slug: "select",
      state: "trigger-focus-visible",
      reference: { setup: [...openSettings, { tabTo: selectTrigger }, { wait: 400 }] },
      replica: { url: "/fixture/select", setup: [{ tabTo: ".ui-select-trigger" }, { wait: 400 }] },
      parts: [{ name: "Trigger", reference: selectTrigger, replica: ".ui-select-trigger" }],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: { setup: [...openSettings, { tabTo: `${settings} input[role=switch]:not(:checked) >> nth=0` }, { wait: 400 }] },
      replica: { url: "/fixture/switch?aria-label=Setting", setup: [{ tabTo: ".ui-switch" }, { wait: 400 }] },
      parts: [
        { name: "Ring", reference: ringOff, replica: ".ui-switch", ignore: ["background-color", "height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] },
        { name: "Track", reference: trackOff, replica: ".ui-switch", ignore: ["box-shadow", "outline-width"] },
      ],
    },
    {
      slug: "select",
      state: "item-highlight",
      reference: { setup: [...closeAll, ...openSettings, { click: selectTrigger }, { waitFor: selectPopup }, { wait: 500 }, { press: "ArrowDown" }, { wait: 400 }] },
      replica: { url: "/fixture/select", setup: [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, { wait: 400 }, { press: "ArrowDown" }, { wait: 400 }] },
      parts: [
        { name: "Item", reference: `${selectPopup} [role=menuitem] >> nth=0`, replica: ".ui-select-item[data-highlighted]", ignore: itemBox },
        { name: "Item Content", reference: `${selectPopup} [role=menuitem] >> nth=0 >> div >> nth=0`, replica: ".ui-select-item[data-highlighted]", ignore: itemContent },
      ],
    },
    {
      slug: "menu",
      state: "item-highlight",
      reference: { setup: [...closeAll, ...rest, { click: ".notion-sidebar-switcher" }, { waitFor: switcherSettings }, { wait: 800 }, { press: "ArrowDown" }, { wait: 400 }] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 400 }, { press: "ArrowDown" }, { wait: 400 }] },
      parts: [
        { name: "Item", reference: switcherFocus, replica: ".ui-menu-item[data-highlighted]", ignore: itemBox },
        { name: "Item Content", reference: `${switcherFocus} >> div >> nth=0`, replica: ".ui-menu-item[data-highlighted]", ignore: [...itemContent, "font-size", "line-height", "padding-left", "padding-right", "column-gap", "row-gap"] },
      ],
    },
    {
      slug: "tabs",
      state: "pill",
      reference: { setup: openMembers },
      replica: { url: "/fixture/tabs?variant=pill" },
      parts: [
        { name: "Active", reference: activeTab, replica: ".ui-tabs-tab[data-selected]", ignore: ["line-height"] },
        { name: "Active Text", reference: `${activeTab} > div`, replica: ".ui-tabs-tab[data-selected]", ignore: tabText },
        { name: "Tab", reference: groupsTab, replica: ".ui-tabs-tab:not([data-selected]) >> nth=0", ignore: ["color", "line-height"] },
        { name: "Tab Text", reference: `${groupsTab} > div`, replica: ".ui-tabs-tab:not([data-selected]) >> nth=0", ignore: tabText },
      ],
    },
    {
      slug: "tabs",
      state: "pill-focus-visible",
      reference: { setup: [...openMembers, { tabTo: groupsTab }, { wait: 400 }] },
      replica: { url: "/fixture/tabs?variant=pill", setup: [{ tabTo: ".ui-tabs-tab[data-selected]" }, { press: "ArrowRight" }, { wait: 400 }] },
      parts: [{ name: "Tab", reference: groupsTab, replica: ".ui-tabs-tab:focus-visible", ignore: ["color", "line-height"] }],
    },
    {
      slug: "checkbox",
      state: "off",
      reference: { setup: chat },
      replica: { url: "/fixture/checkbox" },
      parts: [{ name: "Box", reference: todoBox, replica: ".ui-checkbox" }],
    },
    {
      slug: "table",
      state: "simple",
      reference: { setup: chat },
      replica: { url: "/fixture/table?variant=simple" },
      parts: [
        { name: "Head", reference: "table th >> nth=0", replica: ".ui-table-head >> nth=0" },
        { name: "First Cell", reference: "table td >> nth=0", replica: ".ui-table-cell >> nth=0" },
        { name: "Cell", reference: "table td >> nth=1", replica: ".ui-table-cell >> nth=1" },
      ],
    },
    {
      slug: "code-block",
      state: "rest",
      reference: { setup: chat },
      parts: [
        { name: "Surface", reference: codeSurface, replica: ".ui-code-block", ignore: ["height", "font-family"] },
        { name: "Content", reference: "pre", replica: ".ui-code-block-content", ignore: ["height", "padding-top", ...radii] },
        { name: "Code", reference: "pre > code", replica: ".ui-code-block-content > code", ignore: ["height", "padding-left"] },
      ],
    },
    {
      slug: "code-block",
      state: "copy-hover",
      reference: { setup: [...chat, { hover: "pre" }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-code-block-content" }, { wait: 400 }] },
      parts: [{ name: "Copy", reference: '[aria-label="Copy code to clipboard"]', replica: ".ui-code-block-copy" }],
    },
    {
      slug: "kbd",
      state: "sidebar",
      reference: { setup: chat },
      replica: { url: "/fixture/kbd?children=%E2%8C%98K" },
      parts: [{ name: "Kbd", reference: kbdHint, replica: ".ui-kbd" }],
    },
    {
      slug: "breadcrumbs",
      state: "rest",
      reference: { setup: chat },
      parts: [{ name: "Link", reference: crumb, replica: ".ui-breadcrumbs-link >> nth=0" }],
    },
    {
      slug: "breadcrumbs",
      state: "link-hover",
      reference: { setup: [...chat, { hover: crumb }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-breadcrumbs-link >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Link", reference: crumb, replica: ".ui-breadcrumbs-link >> nth=0" }],
    },
    {
      slug: "model-selector",
      state: "trigger",
      reference: { setup: chat },
      parts: [{ name: "Trigger", reference: modelButton, replica: ".ui-model-selector-trigger >> nth=0", ignore: ["color", "font-size", "font-weight", "line-height"] }],
    },
    {
      slug: "label",
      state: "rest",
      reference: { setup: openProfile },
      replica: { url: "/fixture/label?children=Preferred%20name" },
      parts: [{ name: "Label", reference: preferredName, replica: ".ui-label" }],
    },
    {
      slug: "field",
      state: "rest",
      reference: { setup: openProfile },
      parts: [{ name: "Label", reference: preferredName, replica: ".ui-field-label" }],
    },
    {
      slug: "message",
      state: "user",
      reference: { setup: chat },
      replica: { url: "/fixture/message" },
      parts: [{ name: "Bubble", reference: bubble, replica: '.ui-message[data-from="user"] .ui-message-content', ignore: ["height", "font-size", "line-height"] }],
    },
    {
      slug: "message",
      state: "action",
      reference: { setup: chat },
      replica: { url: "/fixture/message" },
      parts: [{ name: "Action", reference: copyResponse, replica: ".ui-message-action >> nth=0" }],
    },
    {
      slug: "message",
      state: "action-hover",
      reference: { setup: [...chat, { hover: copyResponse }, { wait: 500 }] },
      replica: { url: "/fixture/message", setup: [{ hover: ".ui-message-action >> nth=0" }, { wait: 500 }] },
      parts: [{ name: "Action", reference: copyResponse, replica: ".ui-message-action >> nth=0" }],
    },
    {
      slug: "message",
      state: "action-focus-visible",
      reference: { setup: [...chat, { tabTo: copyResponse }, { wait: 400 }] },
      replica: { url: "/fixture/message", setup: [{ tabTo: ".ui-message-action >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Action", reference: copyResponse, replica: ".ui-message-action >> nth=0" }],
    },
    {
      slug: "tooltip",
      state: "action",
      reference: { setup: [...chat, { hover: copyResponse }, { waitFor: copyTip }, { wait: 400 }] },
      replica: { setup: [{ hover: '.demo-stage .ui-button:has(:text-is("Search"))' }, { waitFor: ".ui-tooltip-popup" }, { wait: 400 }] },
      parts: [{ name: "Popup", reference: copyTip, replica: ".ui-tooltip-popup", ignore: ["transition"] }],
    },
    {
      slug: "reasoning",
      state: "rest",
      reference: { setup: chat },
      replica: { url: "/fixture/reasoning" },
      parts: [
        { name: "Trigger", reference: workedRow, replica: ".ui-reasoning-trigger" },
        { name: "Title", reference: worked, replica: ".ui-reasoning-title" },
      ],
    },
    {
      slug: "chain-of-thought",
      state: "open",
      reference: { setup: openWorked },
      replica: { url: "/fixture/chain-of-thought" },
      parts: [
        { name: "Title", reference: worked, replica: ".ui-chain-of-thought-title" },
        { name: "Step Label", reference: firstStep, replica: ".ui-chain-of-thought-step-label >> nth=0" },
      ],
    },
    {
      slug: "inline-citation",
      state: "rest",
      reference: { setup: chatCited },
      replica: { url: "/fixture/inline-citation" },
      parts: [{ name: "Icon", reference: `${citation} >> img`, replica: ".ui-inline-citation-trigger :is(svg, img) >> nth=0" }],
    },
    {
      slug: "prompt-input",
      state: "rest",
      reference: { setup: chat },
      replica: { url: "/fixture/prompt-input" },
      parts: [
        { name: "Surface", reference: composer, replica: ".ui-prompt-input", ignore: ["height", "font-family"] },
        { name: "Textarea", reference: composerBox, replica: ".ui-prompt-input-textarea", ignore: ["padding-top"] },
        { name: "Placeholder", reference: `${composerBox}::after`, replica: ".ui-prompt-input-textarea", ignore: ["height", "min-height", "padding-top", "padding-right", "padding-left"] },
      ],
    },
    {
      slug: "prompt-input",
      state: "focus-visible",
      reference: { setup: [...chat, { tabTo: composerBox }, { wait: 400 }] },
      replica: { url: "/fixture/prompt-input", setup: [{ tabTo: ".ui-prompt-input-textarea" }, { wait: 400 }] },
      parts: [
        { name: "Surface", reference: composer, replica: ".ui-prompt-input", ignore: ["height", "font-family"] },
        { name: "Textarea", reference: composerBox, replica: ".ui-prompt-input-textarea", ignore: ["padding-top"] },
        { name: "Placeholder", reference: `${composerBox}::after`, replica: ".ui-prompt-input-textarea", ignore: ["height", "min-height", "padding-top", "padding-right", "padding-left"] },
      ],
    },
  ],
} satisfies StyleTargets;
