import type { Step, StyleTargets } from "../lib/types.ts";

const pro = "https://pro.aave.com";
const preferences = `${pro}/preferences`;
const watch = `${pro}/watch-address`;
const primary = 'button[data-variant=primary][data-size=md]:has-text("Get Started"):visible';
const secondary = 'button[data-variant=secondary][data-size=md]:has-text("Deny All")';
const quaternary = 'button[aria-label^="Date Format"] [data-variant=quaternary][data-size=md]';
const tertiary = '[role=dialog] button[data-variant=tertiary][data-size=xl]:has-text("Cancel")';
const wallet = "[role=dialog] input[name=name]";
const toggle = "button[role=switch]";
const card = "section > div > div:has(#analytics)";
const still = "document.getAnimations().forEach((animation) => { try { animation.currentTime = 0; animation.pause(); } catch {} })";
const consent: Step[] = [{ click: secondary }, { wait: 600 }];
const dialog: Step[] = [{ click: 'button:has-text("Add Address"):visible' }, { waitFor: wallet }, { wait: 600 }];
const inherited = ["color", "font-size", "font-weight", "line-height"];
const gutter = ["padding-left", "padding-right"];
const frame = ["box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "transition"];
const padding = ["padding-top", "padding-right", "padding-bottom", "padding-left"];
const corners = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];

const sections = [
  {
    title: "Appearance",
    rows: [
      { label: "Theme", hint: "Change the look and feel of the app", control: { type: "select", value: "Light" } },
      { label: "Time Format", hint: "Choose between 12-hour or 24-hour time format", control: { type: "select", value: "12h" } },
      { label: "Date Format", hint: "Select how dates are displayed", control: { type: "select", value: "November 24, 2026" } },
    ],
  },
  { title: "Transactions", rows: [{ label: "Approvals", hint: "Choose how token spending is approved", control: { type: "select", value: "Permit" } }] },
  { title: "Security", rows: [{ label: "Analytics", hint: "Manage cookies and tracking preferences", control: { type: "switch" } }] },
];
const nav = [
  { items: [{ label: "Preferences", active: true }, { label: "Account" }, { label: "Watch Address" }] },
  { label: "Resources", items: [{ label: "Changelog" }, { label: "Help Center" }, { label: "Developer Docs" }] },
];
const spec = (value: object) => encodeURIComponent(JSON.stringify(value));
const settingsFixture = `/fixture/settings?spec=${spec({ width: 610, sections })}`;
const layoutFixture = `/fixture/settings-layout?spec=${spec({ height: 720, title: "Preferences", nav, sections })}`;
const viewport: Step = {
  evaluate: "Object.assign(document.querySelector('.ui-settings-layout').style, { width: '1280px', minWidth: '1280px', flexShrink: '0' })",
};
const noBackLink: Step = { evaluate: "document.querySelector('aside header').style.display = 'none'" };
const appearance = 'main section:has(h4:text-is("Appearance"))';
const themeGroup = 'li:has(strong:text-is("Theme")) [role=group]';
const toggleDemo = {
  url: "/fixture/toggle-group?page",
  setup: [
    { evaluate: "document.querySelector('.ui-toggle-group-group').dataset.variant = 'card'" },
    { click: ".ui-toggle-group-group >> nth=0 >> .ui-toggle >> nth=1" },
    { mouse: [4, 700] },
    { wait: 300 },
  ] as Step[],
};
const settled: Step[] = [{ press: "Escape" }, { wait: 800 }, { evaluate: "window.__fidelityMotion.animations = []" }];
const dateMenu = 'button[aria-label^="Date Format"]';
const openMenu: Step[] = [...consent, { click: dateMenu }, { waitFor: "[role=menu]" }, { wait: 600 }, { mouse: [4, 700] }, { wait: 200 }];
const openReplicaMenu: Step[] = [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { mouse: [4, 700] }, { wait: 200 }];
const text = ["color", "font-size", "font-weight", "line-height", "font-variation-settings"];
const navItem = 'aside a[href="/account"]';
const replicaNavItem = '.ui-settings-layout-nav-item:has-text("Account")';
const insights = `${pro}/insights`;
const loaded: Step[] = [...consent, { waitFor: "[role=table] [role=cell] img" }, { wait: 800 }, { mouse: [4, 700] }];
const tableBody = "[role=table] [class*=_tableBody]";
const tableHead = "[role=table] button[role=columnheader] >> nth=1";
const tableCell = `${tableBody} [role=row] >> nth=0 >> [role=cell] >> nth=1`;
const tipTrigger = 'button[aria-label="Protocol Deposits"]';
const emptyState = "main [class*=_emptyContainer]";

export default {
  style: "aave",
  source: "Aave Pro at pro.aave.com",
  platform: "web",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
    {
      slug: "settings",
      state: "rest",
      reference: { url: preferences, setup: consent },
      replica: { url: settingsFixture },
      parts: [
        { name: "Root", reference: "main > div", replica: ".ui-settings", ignore: ["height"] },
        { name: "Section", reference: appearance, replica: ".ui-settings-section:first-child" },
        { name: "Title", reference: `${appearance} h4`, replica: ".ui-settings-section:first-child .ui-settings-title" },
        { name: "Group", reference: `${appearance} > div:last-child > div`, replica: ".ui-settings-section:first-child .ui-settings-group", ignore: padding },
        {
          name: "Inset",
          reference: `${appearance} > div:last-child > div > div`,
          replica: ".ui-settings-section:first-child .ui-settings-group",
          ignore: ["background-color", "box-shadow", ...corners],
        },
        { name: "Row", reference: 'li:has(strong:text-is("Theme"))', replica: '.ui-settings-row:has-text("Theme")' },
        { name: "LastRow", reference: 'li:has(strong:text-is("Date Format"))', replica: '.ui-settings-row:has-text("Date Format")' },
        { name: "Text", reference: 'li:has(strong:text-is("Theme")) > div:first-child', replica: '.ui-settings-row:has-text("Theme") .ui-settings-text' },
        { name: "Label", reference: 'strong:text-is("Theme")', replica: '.ui-settings-label:text-is("Theme")' },
        { name: "Hint", reference: 'p:text-is("Change the look and feel of the app")', replica: '.ui-settings-hint:text-is("Change the look and feel of the app")' },
      ],
    },
    {
      slug: "settings-layout",
      state: "rest",
      reference: { url: preferences, setup: [...consent, noBackLink, { mouse: [900, 700] }] },
      replica: { url: layoutFixture, setup: [viewport, { mouse: [900, 700] }] },
      parts: [
        { name: "Nav", reference: "aside", replica: ".ui-settings-layout-nav", compareWidth: true, ignore: [...padding, "row-gap", "column-gap"] },
        { name: "Divider", reference: "aside::after", replica: ".ui-settings-layout-nav::after", ignore: inherited },
        { name: "Groups", reference: "aside nav", replica: ".ui-settings-layout-nav", ignore: [...padding, "height", "background-color", "box-shadow", "transition"] },
        { name: "Group", reference: "aside nav ul >> nth=0", replica: ".ui-settings-layout-nav-group >> nth=0" },
        { name: "NavLabel", reference: "aside nav h3", replica: ".ui-settings-layout-nav-label" },
        { name: "NavItem", reference: navItem, replica: replicaNavItem },
        { name: "Active", reference: 'aside a[href="/preferences"]', replica: ".ui-settings-layout-nav-item[data-active]" },
        { name: "Content", reference: "main", replica: ".ui-settings-layout-content", ignore: ["height"] },
        { name: "Column", reference: "main > div", replica: ".ui-settings-layout-content > .ui-settings", compareWidth: true, ignore: ["height"] },
        { name: "Title", reference: "main h2", replica: ".ui-settings-layout-title" },
      ],
    },
    {
      slug: "settings-layout",
      state: "nav-hover",
      reference: { url: preferences, setup: consent },
      replica: { url: layoutFixture, setup: [viewport] },
      force: ["hover"],
      parts: [{ name: "NavItem", reference: navItem, replica: replicaNavItem }],
    },
    {
      slug: "settings-layout",
      state: "nav-focus-visible",
      reference: { url: preferences, setup: [...consent, { tabTo: navItem }, { wait: 300 }] },
      replica: { url: layoutFixture, setup: [viewport, { tabTo: replicaNavItem }, { wait: 300 }] },
      parts: [{ name: "NavItem", reference: navItem, replica: replicaNavItem }],
    },
    {
      slug: "button",
      state: "primary",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Get%20Started" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Get%20Started" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Deny%20All" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: pro },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Deny%20All" },
      force: ["hover"],
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "quaternary",
      reference: { url: preferences },
      replica: { url: "/fixture/button?variant=quaternary&size=md&children=November%2022%2C%202026" },
      parts: [{ name: "Button", reference: quaternary, replica: ".ui-button", ignore: ["padding-right"] }],
    },
    {
      slug: "button",
      state: "tertiary-xl",
      reference: { url: watch, setup: dialog },
      replica: { url: "/fixture/button?variant=tertiary&size=xl&children=Cancel" },
      parts: [{ name: "Button", reference: tertiary, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: watch, setup: dialog },
      replica: { url: "/fixture/input?size=lg&placeholder=Wallet%20Name" },
      parts: [
        { name: "Input", reference: wallet, replica: ".ui-input", ignore: [...frame, ...gutter] },
        { name: "Frame", reference: "[role=dialog] div:has(> div > input[name=name])", replica: ".ui-input", ignore: gutter },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: preferences, setup: consent },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: preferences, setup: [...consent, { click: toggle }, { wait: 600 }] },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${toggle}[aria-checked=true]`, replica: ".ui-switch[data-checked]", ignore: inherited },
        { name: "Thumb", reference: `${toggle}[aria-checked=true]::after`, replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "button",
      state: "primary-focus-visible",
      reference: { url: pro, setup: [{ tabTo: primary }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Get%20Started", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-focus-visible",
      reference: { url: pro, setup: [{ tabTo: secondary }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Deny%20All", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "quaternary-focus-visible",
      reference: { url: preferences, setup: [...consent, { tabTo: dateMenu }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=quaternary&size=md&children=November%2022%2C%202026", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [
        { name: "Button", reference: quaternary, replica: ".ui-button", ignore: ["padding-right", "outline-width", "outline-style", "outline-color", "outline-offset"] },
        { name: "Trigger", reference: dateMenu, replica: ".ui-button", ignore: [...text, ...padding, "background-color", "transition"] },
      ],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: watch, setup: [...dialog, { tabTo: wallet }, { wait: 300 }] },
      replica: { url: "/fixture/input?size=lg&placeholder=Wallet%20Name", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [
        { name: "Input", reference: wallet, replica: ".ui-input", ignore: [...frame, ...gutter, "background-color"] },
        { name: "Frame", reference: "[role=dialog] div:has(> div > input[name=name])", replica: ".ui-input", ignore: gutter },
      ],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: { url: preferences, setup: [...consent, { tabTo: toggle }, { wait: 300 }] },
      replica: { url: "/fixture/switch", setup: [{ tabTo: ".ui-switch" }, { wait: 300 }] },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "focus-pointer",
      reference: { url: preferences, setup: [...consent, { click: toggle }, { wait: 600 }] },
      replica: { url: "/fixture/switch", setup: [{ click: ".ui-switch" }, { wait: 600 }] },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "toggle-group",
      state: "rest",
      reference: { url: preferences, setup: [...consent, { mouse: [4, 700] }] },
      replica: toggleDemo,
      parts: [
        { name: "Group", reference: themeGroup, replica: ".ui-toggle-group-group" },
        { name: "Item", reference: `${themeGroup} button[aria-checked=false]`, replica: ".ui-toggle:not([data-pressed])" },
        { name: "Selected", reference: `${themeGroup} button[aria-checked=true]`, replica: ".ui-toggle[data-pressed]", ignore: ["background-color"] },
        { name: "Highlight", reference: `${themeGroup} > div`, replica: ".ui-toggle[data-pressed]", ignore: [...text, ...padding, "transition", "transform"] },
      ],
    },
    {
      slug: "toggle-group",
      state: "item-hover",
      reference: { url: preferences, setup: consent },
      replica: toggleDemo,
      force: ["hover"],
      parts: [{ name: "Item", reference: `${themeGroup} button[aria-checked=false]`, replica: ".ui-toggle:not([data-pressed])" }],
    },
    {
      slug: "toggle-group",
      state: "focus-visible",
      reference: { url: preferences, setup: [...consent, { tabTo: themeGroup }, { wait: 300 }] },
      replica: { url: toggleDemo.url, setup: [...toggleDemo.setup, { tabTo: ".ui-toggle[data-pressed]" }, { wait: 300 }] },
      parts: [
        { name: "Group", reference: themeGroup, replica: ".ui-toggle-group-group" },
        { name: "Selected", reference: `${themeGroup} button[aria-checked=true]`, replica: ".ui-toggle[data-pressed]", ignore: ["background-color"] },
      ],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: preferences, setup: openMenu },
      replica: { url: "/fixture/menu", setup: openReplicaMenu },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup", ignore: ["height"] },
        { name: "Item", reference: "[role=menu] [role=menuitem] >> nth=1", replica: ".ui-menu-item >> nth=1" },
        { name: "Label", reference: "[role=menu] [role=menuitem] >> nth=1 >> div >> nth=0", replica: ".ui-menu-item >> nth=1 >> .ui-menu-label" },
      ],
      motion: {
        part: "Popup",
        reference: [...settled, { click: dateMenu }],
        replica: [...settled, { click: "text=Account" }],
      },
    },
    {
      slug: "menu",
      state: "highlighted-focus-visible",
      reference: { url: preferences, setup: [...openMenu, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/menu", setup: [...openReplicaMenu, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [
        { name: "Item", reference: "[role=menu] [role=menuitem][data-highlighted]", replica: ".ui-menu-item[data-highlighted]" },
        { name: "Label", reference: "[role=menu] [role=menuitem][data-highlighted] > div", replica: ".ui-menu-item[data-highlighted] .ui-menu-label" },
      ],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: preferences, setup: consent },
      parts: [{ name: "Card", reference: card, replica: ".ui-card", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"] }],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: insights, setup: loaded },
      replica: { url: "/fixture/table", setup: [{ mouse: [4, 700] }] },
      parts: [
        { name: "Head", reference: tableHead, replica: ".ui-table-head >> nth=1", ignore: ["color", "padding-right", "padding-bottom", "padding-left", "border-bottom-width", "border-bottom-style", "border-bottom-color"] },
        { name: "Cell", reference: tableCell, replica: ".ui-table-body .ui-table-cell >> nth=1", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "border-top-right-radius", "border-bottom-right-radius", "font-weight"] },
      ],
    },
    {
      slug: "data-table",
      state: "rest",
      reference: { url: insights, setup: loaded },
      replica: { url: "/fixture/data-table", setup: [{ mouse: [4, 700] }] },
      parts: [{ name: "Sort", reference: tableHead, replica: ".ui-data-table-sort >> nth=1", ignore: ["color"] }],
    },
    {
      slug: "data-table",
      state: "sort-hover",
      reference: { url: insights, setup: [...loaded, { hover: tableHead }, { wait: 300 }] },
      replica: { url: "/fixture/data-table", setup: [{ hover: ".ui-data-table-sort >> nth=1" }, { wait: 300 }] },
      parts: [{ name: "Sort", reference: tableHead, replica: ".ui-data-table-sort >> nth=1", ignore: ["color"] }],
    },
    {
      slug: "data-table",
      state: "sort-focus-visible",
      reference: { url: insights, setup: [...loaded, { tabTo: tableHead }, { wait: 300 }] },
      replica: { url: "/fixture/data-table", setup: [{ tabTo: ".ui-data-table-sort >> nth=1" }, { wait: 300 }] },
      parts: [{ name: "Sort", reference: tableHead, replica: ".ui-data-table-sort >> nth=1", ignore: ["color"] }],
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: watch, setup: [...dialog, { mouse: [4, 700] }] },
      replica: { url: "/fixture/dialog", setup: [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }, { mouse: [4, 700] }] },
      parts: [
        { name: "Popup", reference: "[role=dialog]", replica: ".ui-dialog-popup", compareWidth: true, ignore: ["height", "transform"] },
        { name: "Title", reference: "[role=dialog] h3", replica: ".ui-dialog-title" },
      ],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: insights, setup: [...consent, { hover: tipTrigger }, { wait: 1200 }] },
      replica: { url: "/fixture/tooltip?content=Total%20value%20of%20assets%20deposited%20across%20all%20Aave%20protocol%20versions&children=Info", setup: [{ hover: "[data-base-ui-tooltip-trigger]" }, { wait: 1200 }] },
      parts: [{ name: "Popup", reference: "[data-radix-popper-content-wrapper] > div > div:first-child", replica: ".ui-tooltip-popup", ignore: ["width", "height"] }],
    },
    {
      slug: "select",
      state: "open",
      reference: { url: preferences, setup: openMenu },
      replica: { url: "/fixture/select", setup: [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, { wait: 600 }, { mouse: [4, 700] }, { wait: 200 }] },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-select-popup", ignore: ["height", "width", "font-family"] },
        { name: "Item", reference: "[role=menu] [role=menuitem] >> nth=1", replica: ".ui-select-item:not([data-highlighted]):not([data-selected]) >> nth=0", ignore: ["width"] },
      ],
      motion: {
        part: "Popup",
        reference: [...settled, { click: dateMenu }],
        replica: [...settled, { click: ".ui-select-trigger" }],
      },
    },
    {
      slug: "empty",
      state: "rest",
      reference: { url: watch, setup: consent },
      replica: { url: "/fixture/empty" },
      parts: [
        { name: "Empty", reference: emptyState, replica: ".ui-empty", ignore: ["width", "height"] },
        { name: "Title", reference: `${emptyState} h3`, replica: ".ui-empty-title", ignore: ["width"] },
        { name: "Description", reference: `${emptyState} p`, replica: ".ui-empty-description", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "separator",
      state: "horizontal",
      reference: { url: insights, setup: consent },
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Separator", reference: "main hr >> nth=0", replica: ".ui-separator" }],
    },
    {
      slug: "separator",
      state: "vertical",
      reference: { url: insights, setup: consent },
      replica: { url: "/fixture/separator?orientation=vertical" },
      parts: [{ name: "Separator", reference: "main [class*=_separator] >> nth=0", replica: ".ui-separator", compareWidth: true, ignore: ["height"] }],
    },
    ...(
      [
        ["sans-h1", "main h1 >> nth=0", "Insights"],
        ["sans-h2", "main h2 >> nth=0", "Protocol"],
        ["body", "main h1 >> nth=0 >> xpath=following-sibling::p[1]", "Overview of protocol activity"],
      ] as const
    ).map(([variant, reference, children]) => ({
      slug: "text",
      state: variant,
      reference: { url: insights, setup: consent },
      replica: { url: `/fixture/text?variant=${variant}${variant === "body" ? "&tone=fg-3" : ""}&children=${encodeURIComponent(children)}` },
      parts: [{ name: "Text", reference, replica: ".ui-text", ignore: ["width", "height"] }],
    })),
    {
      slug: "preview-card",
      state: "open",
      reference: { url: pro, setup: [...consent, { hover: "[class*=wrALNW_trigger]:visible >> nth=0" }, { waitFor: "[data-radix-popper-content-wrapper] > [class*=wrALNW_content]" }, { wait: 900 }] },
      replica: { url: "/fixture/preview-card", setup: [{ hover: ".ui-preview-card-trigger" }, { waitFor: ".ui-preview-card-popup" }, { wait: 900 }] },
      parts: [{ name: "Popup", reference: "[data-radix-popper-content-wrapper] > [class*=wrALNW_content]", replica: ".ui-preview-card-popup", ignore: ["width", "height", "font-family"] }],
    },
    {
      slug: "skeleton",
      state: "rest",
      reference: { url: `${pro}/explore/earn`, setup: [...consent, { waitFor: "[class*=_skeleton]" }, { evaluate: still }] },
      replica: { url: "/fixture/skeleton", setup: [{ evaluate: still }] },
      parts: [{ name: "Skeleton", reference: "[class*=_skeleton]:visible >> nth=0", replica: ".ui-skeleton", ignore: ["width", "height"] }],
    },
    {
      slug: "field",
      state: "rest",
      reference: { url: watch, setup: [...dialog, { mouse: [4, 700] }] },
      replica: { url: "/fixture/field", setup: [{ mouse: [4, 700] }] },
      parts: [
        { name: "Field", reference: "[role=dialog] label[for=address]", replica: ".ui-field", ignore: ["height", "padding-bottom", "font-weight", "line-height"] },
        { name: "Label", reference: "[role=dialog] label[for=address]", replica: ".ui-field-label", ignore: ["height", "padding-bottom", "flex-direction", "align-items"] },
      ],
    },
  ],
} satisfies StyleTargets;
