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
// The artwork on the tile keeps moving, so only the tile is compared.
const noArtwork: Step = { evaluate: "document.querySelectorAll('[role=dialog] [class*=_icon] > svg').forEach((el) => { el.style.display = 'none'; })" };
const themeGroup = 'li:has(strong:text-is("Theme")) [role=group]';
const toggleDemo = { url: "/fixture/toggle-group?specimen=ToggleGroup", setup: [{ mouse: [4, 700] }, { wait: 300 }] as Step[] };
const settled: Step[] = [{ press: "Escape" }, { wait: 800 }, { evaluate: "window.__fidelityMotion.animations = []" }];
const dateMenu = 'button[aria-label^="Date Format"]';
const openMenu: Step[] = [...consent, { click: dateMenu }, { waitFor: "[role=menu]" }, { wait: 600 }, { mouse: [4, 700] }, { wait: 200 }];
const openReplicaMenu: Step[] = [{ click: ".ui-button" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { mouse: [4, 700] }, { wait: 200 }];
const insights = `${pro}/insights`;
const loaded: Step[] = [...consent, { waitFor: "[role=table] [role=cell] img" }, { wait: 800 }, { mouse: [4, 700] }];
const tableBody = "[role=table] [class*=_tableBody]";
const tableHead = "[role=table] button[role=columnheader] >> nth=1";
// The live table opens sorted by its first figure, and gives every column a minimum width.
const sorted: Step[] = [{ click: ".ui-data-table-sort >> nth=1" }];
const tableCell = `${tableBody} [role=row] >> nth=0 >> [role=cell] >> nth=1`;
const tipTrigger = 'button[aria-label="Protocol Deposits"]';

export default {
  style: "aave",
  source: "Aave Pro at pro.aave.com",
  platform: "web",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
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
      replica: { url: "/fixture/button?specimen=Button" },
      parts: [{ name: "Button", reference: quaternary, replica: ".ui-button" }],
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
      replica: { url: "/fixture/input?specimen=Input" },
      parts: [
        { name: "Input", reference: wallet, replica: ".ui-input", ignore: ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "box-shadow", "transition"] },
        { name: "Frame", reference: "[role=dialog] div:has(> div > input[name=name])", replica: ".ui-input", ignore: ["padding-right", "padding-left"] },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: preferences, setup: consent },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch" },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: preferences, setup: [...consent, { click: toggle }, { wait: 600 }] },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${toggle}[aria-checked=true]`, replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: `${toggle}[aria-checked=true]::after`, replica: ".ui-switch[data-checked] .ui-switch-thumb" },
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
      replica: { url: "/fixture/button?specimen=Button", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [
        { name: "Button", reference: quaternary, replica: ".ui-button", ignore: ["outline-width", "outline-style", "outline-color", "outline-offset"] },
        { name: "Trigger", reference: dateMenu, replica: ".ui-button", ignore: ["padding-right", "padding-left", "transition", "background-color"] },
      ],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: watch, setup: [...dialog, { tabTo: wallet }, { wait: 300 }] },
      replica: { url: "/fixture/input?specimen=Input", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [
        { name: "Input", reference: wallet, replica: ".ui-input", ignore: ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "box-shadow", "background-color", "transition"] },
        { name: "Frame", reference: "[role=dialog] div:has(> div > input[name=name])", replica: ".ui-input", ignore: ["padding-right", "padding-left"] },
      ],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: { url: preferences, setup: [...consent, { tabTo: toggle }, { wait: 300 }] },
      replica: { url: "/fixture/switch", setup: [{ tabTo: ".ui-switch" }, { wait: 300 }] },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch" },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "focus-pointer",
      reference: { url: preferences, setup: [...consent, { click: toggle }, { wait: 600 }] },
      replica: { url: "/fixture/switch", setup: [{ click: ".ui-switch" }, { wait: 600 }] },
      parts: [
        { name: "Track", reference: toggle, replica: ".ui-switch" },
        { name: "Thumb", reference: `${toggle}::after`, replica: ".ui-switch-thumb" },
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
        { name: "Selected", reference: `${themeGroup} button[aria-checked=true]`, replica: ".ui-toggle[data-pressed]" },
        { name: "Highlight", reference: `${themeGroup} > div`, replica: ".ui-toggle-group-group::before", ignore: ["transform"] },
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
        { name: "Selected", reference: `${themeGroup} button[aria-checked=true]`, replica: ".ui-toggle[data-pressed]" },
      ],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: preferences, setup: openMenu },
      replica: { url: "/fixture/menu?specimen=Menu", setup: openReplicaMenu },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup" },
        { name: "Item", reference: "[role=menu] [role=menuitem] >> nth=1", replica: ".ui-menu-item >> nth=1" },
        { name: "Label", reference: "[role=menu] [role=menuitem] >> nth=1 >> div >> nth=0", replica: ".ui-menu-item >> nth=1 >> .ui-menu-label" },
      ],
      motion: {
        part: "Popup",
        reference: [...settled, { click: dateMenu }],
        replica: [...settled, { click: ".ui-button" }],
      },
    },
    {
      slug: "menu",
      state: "highlighted-focus-visible",
      reference: { url: preferences, setup: [...openMenu, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/menu?specimen=Menu", setup: [...openReplicaMenu, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [
        { name: "Item", reference: "[role=menu] [role=menuitem][data-highlighted]", replica: ".ui-menu-item[data-highlighted]" },
        { name: "Label", reference: "[role=menu] [role=menuitem][data-highlighted] > div", replica: ".ui-menu-item[data-highlighted] .ui-menu-label" },
      ],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: preferences, setup: consent },
      replica: { url: "/fixture/card?specimen=Card" },
      parts: [{ name: "Card", reference: card, replica: ".ui-card", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] }],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: insights, setup: loaded },
      replica: { url: "/fixture/table?specimen=Table", setup: [{ mouse: [4, 700] }] },
      parts: [
        { name: "Head", reference: "[role=table] button[role=columnheader] >> nth=2", replica: ".ui-table-head >> nth=1", ignore: ["width", "padding-bottom", "border-bottom-width", "border-bottom-style", "border-bottom-color"] },
        { name: "Cell", reference: tableCell, replica: ".ui-table-body .ui-table-cell >> nth=1", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "border-top-right-radius", "border-bottom-right-radius", "font-weight"] },
      ],
    },
    {
      slug: "data-table",
      state: "rest",
      reference: { url: insights, setup: loaded },
      replica: { url: "/fixture/data-table?specimen=DataTable", setup: [...sorted, { mouse: [4, 700] }, { wait: 300 }] },
      parts: [{ name: "Sort", reference: tableHead, replica: ".ui-data-table-sort >> nth=1", ignore: ["width"] }],
    },
    {
      slug: "data-table",
      state: "sort-hover",
      reference: { url: insights, setup: [...loaded, { hover: tableHead }, { wait: 300 }] },
      replica: { url: "/fixture/data-table?specimen=DataTable", setup: [...sorted, { hover: ".ui-data-table-sort >> nth=1" }, { wait: 300 }] },
      parts: [{ name: "Sort", reference: tableHead, replica: ".ui-data-table-sort >> nth=1", ignore: ["width"] }],
    },
    {
      slug: "data-table",
      state: "sort-focus-visible",
      reference: { url: insights, setup: [...loaded, { tabTo: tableHead }, { wait: 300 }] },
      replica: { url: "/fixture/data-table?specimen=DataTable", setup: [...sorted, { mouse: [4, 700] }, { evaluate: "document.activeElement.blur()" }, { tabTo: ".ui-data-table-sort >> nth=1" }, { wait: 300 }] },
      parts: [{ name: "Sort", reference: tableHead, replica: ".ui-data-table-sort >> nth=1", ignore: ["width"] }],
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: watch, setup: [...dialog, noArtwork, { mouse: [4, 700] }] },
      replica: { url: "/fixture/dialog?specimen=Dialog", setup: [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }, { mouse: [4, 700] }] },
      parts: [
        { name: "Popup", reference: "[role=dialog]", replica: ".ui-dialog-popup", compareWidth: true },
        { name: "Title", reference: "[role=dialog] h3", replica: ".ui-dialog-title" },
      ],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: insights, setup: [...consent, { hover: tipTrigger }, { wait: 1200 }] },
      replica: { url: "/fixture/tooltip?content=Total%20value%20of%20assets%20deposited%20across%20all%20Aave%20protocol%20versions&children=Info", setup: [{ hover: ".demo-stage .ui-button" }, { wait: 1200 }] },
      parts: [{ name: "Popup", reference: "[data-radix-popper-content-wrapper] > div > div:first-child", replica: ".ui-tooltip-popup" }],
    },
    {
      slug: "select",
      state: "open",
      // A select opens with a row highlighted, so the live menu highlights the same one.
      reference: { url: preferences, setup: [...openMenu, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/select?specimen=Select", setup: [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, { wait: 600 }, { mouse: [4, 700] }, { wait: 200 }] },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-select-popup" },
        { name: "Item", reference: "[role=menu] [role=menuitem] >> nth=1", replica: ".ui-select-item:not([data-highlighted]):not([data-selected]) >> nth=0" },
      ],
      motion: {
        part: "Popup",
        reference: [...settled, { click: dateMenu }],
        replica: [...settled, { click: ".ui-select-trigger" }],
      },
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
      parts: [{ name: "Text", reference, replica: ".ui-text" }],
    })),
    {
      slug: "skeleton",
      state: "rest",
      reference: { url: `${pro}/explore/earn`, setup: [...consent, { waitFor: "[class*=_skeleton]" }, { evaluate: still }] },
      replica: { url: "/fixture/skeleton", setup: [{ evaluate: still }] },
      parts: [{ name: "Skeleton", reference: "[class*=_skeleton]:visible >> nth=0", replica: ".ui-skeleton", ignore: ["height"] }],
    },
    {
      slug: "field",
      state: "rest",
      reference: { url: watch, setup: [...dialog, { mouse: [4, 700] }] },
      replica: { url: "/fixture/field?specimen=Field", setup: [{ mouse: [4, 700] }] },
      parts: [
        { name: "Field", reference: "[role=dialog] label[for=address]", replica: ".ui-field", ignore: ["height", "padding-bottom", "font-weight", "line-height"] },
        { name: "Label", reference: "[role=dialog] label[for=address]", replica: ".ui-field-label", ignore: ["height", "padding-bottom"] },
      ],
    },
  ],
} satisfies StyleTargets;
