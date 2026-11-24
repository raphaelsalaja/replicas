import type { Step, StyleTargets } from "../lib/types.ts";

const site = "https://visitors.now";
const demo = `${site}/s/godly.website`;
const settle: Step[] = [{ wait: 1500 }];
const page = (url: string, ...setup: Step[]) => ({ url, setup: [...settle, ...setup] });
const blur: Step = { evaluate: "document.activeElement && document.activeElement.blur()" };
const reveal = (selector: string): Step[] => [
  { evaluate: `document.querySelector('${selector}')?.scrollIntoView({ block: "center" })` },
  { wait: 400 },
];

const today = 'button[data-slot=dropdown-menu-trigger]:has-text("Today")';
const trial = 'button[data-slot=button]:has-text("Start 14 day free trial")';
const realtime = 'button[data-slot=button]:has-text("Realtime")';
const performance = 'button[data-slot=button]:has-text("Performance")';
const pagesCard = "[data-slot=card] >> nth=2";
const menuPopup = "[data-slot=dropdown-menu-content]";
const callSite = ["padding-right", "column-gap", "row-gap"];
const ghostLogin = "button[data-slot=button][type=button] >> nth=0";
const slimTab = (n: number) => `[data-slot=tabs-list] >> nth=0 >> [data-slot=tabs-trigger] >> nth=${n}`;
const segmentedTab = (n: number) => `[data-slot=marketing-tabs-list] >> nth=0 >> [data-slot=marketing-tabs-trigger] >> nth=${n}`;
const closedTrigger = "[data-slot=accordion-item][data-closed] >> nth=0 >> [data-slot=accordion-trigger]";
const replicaClosedTrigger = ".ui-accordion > [data-closed] >> nth=0 >> .ui-accordion-trigger";
const tag = (selector: string): Step => ({ evaluate: `document.querySelector('${selector}')?.setAttribute('data-probe', '')` });
const focused: Step[] = [{ wait: 300 }];
const register = 'a:has-text("Register")';
const registerFixture = "/fixture/link?href=%23&variant=accent&children=Register";
const comparisonRow = "table tbody tr >> nth=0";
const borderedTable = { evaluate: "document.querySelector('.demo-stage .ui-table')?.setAttribute('data-variant', 'bordered')" };
const tipReveal = "[...document.querySelectorAll('[data-slot=tooltip-trigger]')].find((el) => el.checkVisibility())?.scrollIntoView({ block: 'center' })";
const demoRow = ".demo-stage >> nth=0 >> .ui-table-body .ui-table-row >> nth=0";

export default {
  style: "visitors",
  source: "Visitors public demo dashboard at visitors.now/s/godly.website, plus the homepage and login page",
  platform: "web",
  login: "https://visitors.now/login",
  auth: false,
  theme: {
    mode: "steps",
    light: [],
    dark: [{ evaluate: "document.documentElement.classList.add('dark')" }, { wait: 700 }],
  },
  targets: [
    {
      slug: "button",
      state: "surface",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=surface&size=sm&children=Today" },
      parts: [{ name: "Button", reference: today, replica: ".ui-button", ignore: ["column-gap", "row-gap"] }],
    },
    {
      slug: "button",
      state: "surface-hover",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=surface&size=sm&children=Today" },
      force: ["hover"],
      parts: [{ name: "Button", reference: today, replica: ".ui-button", ignore: ["column-gap", "row-gap"] }],
    },
    {
      slug: "button",
      state: "primary",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=primary&size=sm&children=Start%20trial" },
      parts: [{ name: "Button", reference: trial, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-xs",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=ghost&size=xs&children=Realtime" },
      parts: [{ name: "Button", reference: realtime, replica: ".ui-button", ignore: callSite }],
    },
    {
      slug: "button",
      state: "ghost-xs-hover",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=ghost&size=xs&children=Realtime" },
      force: ["hover"],
      parts: [{ name: "Button", reference: realtime, replica: ".ui-button", ignore: callSite }],
    },
    {
      slug: "button",
      state: "ghost-xs-disabled",
      reference: page(demo),
      replica: { url: "/fixture/button?variant=ghost&size=xs&disabled=true&children=Performance" },
      parts: [{ name: "Button", reference: performance, replica: ".ui-button", ignore: callSite }],
    },
    {
      slug: "button",
      state: "primary-disabled",
      reference: page(`${site}/login`, blur),
      replica: { url: "/fixture/button?variant=primary&size=default&disabled=true&children=Continue%20with%20email" },
      parts: [{ name: "Button", reference: "button[type=submit]", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost",
      reference: page(`${site}/login`, blur),
      replica: { url: "/fixture/button?variant=ghost&size=default&children=Continue" },
      parts: [{ name: "Button", reference: "button[data-slot=button][type=button] >> nth=0", replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: page(`${site}/login`, blur),
      replica: { url: "/fixture/input?placeholder=Email%20address" },
      parts: [{ name: "Input", reference: "input[type=email]", replica: ".ui-input" }],
    },
    {
      slug: "input",
      state: "focus",
      reference: page(`${site}/login`, { focus: "input[type=email]" }, { wait: 300 }),
      replica: { url: "/fixture/input?placeholder=Email%20address", setup: [{ focus: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Input", reference: "input[type=email]", replica: ".ui-input" }],
    },
    {
      slug: "tabs",
      state: "slim",
      reference: page(demo),
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: "[data-slot=tabs-list] >> nth=0", replica: ".ui-tabs-list" },
        { name: "Active", reference: "[data-slot=tabs-trigger][data-active] >> nth=0", replica: ".ui-tabs-tab[data-active]" },
        {
          name: "Inactive",
          reference: "[data-slot=tabs-trigger]:not([data-active]) >> nth=0",
          replica: ".ui-tabs-tab:not([data-active])",
        },
      ],
    },
    {
      slug: "tabs",
      state: "slim-hover",
      reference: page(demo),
      replica: { url: "/fixture/tabs" },
      force: ["hover"],
      parts: [
        {
          name: "Inactive",
          reference: "[data-slot=tabs-trigger]:not([data-active]) >> nth=0",
          replica: ".ui-tabs-tab:not([data-active])",
        },
      ],
    },
    {
      slug: "tabs",
      state: "segmented",
      reference: page(site, ...reveal("[data-slot=marketing-tabs-list]")),
      replica: { url: "/fixture/tabs?variant=segmented" },
      parts: [
        { name: "List", reference: "[data-slot=marketing-tabs-list] >> nth=0", replica: ".ui-tabs-list" },
        {
          name: "Tab",
          reference: "[data-slot=marketing-tabs-list] >> nth=0 >> [data-slot=marketing-tabs-trigger]:not([data-active]) >> nth=0",
          replica: ".ui-tabs-tab:not([data-active])",
          ignore: ["padding-right"],
        },
      ],
    },
    {
      slug: "card",
      state: "dashboard",
      reference: page(demo),
      replica: { url: "/fixture/card?children=Pages" },
      parts: [
        { name: "Card", reference: pagesCard, replica: ".ui-card", ignore: ["height"] },
        { name: "Header", reference: `${pagesCard} >> [data-slot=card-header]`, replica: ".ui-card-header", ignore: ["height"] },
        { name: "Title", reference: `${pagesCard} >> [data-slot=card-title]`, replica: ".ui-card-title" },
      ],
    },
    {
      slug: "avatar",
      state: "xs",
      reference: page(demo),
      replica: { url: "/fixture/avatar?size=xs" },
      parts: [{ name: "Avatar", reference: "[data-slot=avatar] >> nth=0", replica: ".ui-avatar", ignore: ["background-color"] }],
    },
    {
      slug: "badge",
      state: "ghost-lg",
      reference: page(site, ...reveal("[data-slot=badge]")),
      replica: { url: "/fixture/badge?variant=ghost&size=lg&children=Monthly" },
      parts: [{ name: "Badge", reference: "[data-slot=badge].bg-bg-a1 >> nth=0", replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "warning-sm",
      reference: page(site, ...reveal("[data-slot=badge]")),
      replica: { url: "/fixture/badge?variant=warning&size=sm&children=-20%25" },
      parts: [{ name: "Badge", reference: "[data-slot=badge].bg-amber-a1 >> nth=0", replica: ".ui-badge" }],
    },
    {
      slug: "accordion",
      state: "closed",
      reference: page(site, ...reveal("[data-slot=accordion]")),
      replica: { url: "/fixture/accordion" },
      parts: [
        {
          name: "Item",
          reference: "[data-slot=accordion-item][data-closed] >> nth=0",
          replica: ".ui-accordion > [data-closed] >> nth=0",
          ignore: ["height"],
        },
        {
          name: "Trigger",
          reference: "[data-slot=accordion-item][data-closed] >> nth=0 >> [data-slot=accordion-trigger]",
          replica: ".ui-accordion > [data-closed] >> nth=0 >> .ui-accordion-trigger",
          ignore: ["height"],
        },
      ],
    },
    {
      slug: "accordion",
      state: "closed-hover",
      reference: page(site, ...reveal("[data-slot=accordion]")),
      replica: { url: "/fixture/accordion" },
      force: ["hover"],
      parts: [
        {
          name: "Item",
          reference: "[data-slot=accordion-item][data-closed] >> nth=0",
          replica: ".ui-accordion > [data-closed] >> nth=0",
          ignore: ["height"],
        },
      ],
    },
    {
      slug: "slider",
      state: "thumb",
      reference: page(site, ...reveal("[role=slider]")),
      replica: { url: "/fixture/slider" },
      parts: [{ name: "Thumb", reference: "[role=slider] >> nth=0", replica: ".ui-slider-thumb" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: page(demo, { click: today }, { wait: 500 }),
      replica: { url: "/fixture/menu", setup: [{ click: ".ui-button" }, { wait: 500 }] },
      parts: [
        { name: "Popup", reference: menuPopup, replica: ".ui-menu-popup", ignore: ["height", "width"] },
        {
          name: "Item",
          reference: `${menuPopup} >> [data-slot=dropdown-menu-item] >> nth=1`,
          replica: ".ui-menu-item >> nth=1",
          ignore: ["width"],
        },
        { name: "Separator", reference: `${menuPopup} >> [data-slot=dropdown-menu-separator] >> nth=0`, replica: ".ui-menu-separator >> nth=0" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { click: today }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: ".ui-button" }],
      },
    },
    {
      slug: "menu",
      state: "item-highlighted",
      reference: page(demo, { click: today }, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }),
      replica: { url: "/fixture/menu", setup: [{ click: ".ui-button" }, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [
        {
          name: "Item",
          reference: `${menuPopup} >> [data-slot=dropdown-menu-item][data-highlighted]`,
          replica: ".ui-menu-item[data-highlighted]",
          ignore: ["width", "background-color"],
        },
      ],
    },
    {
      slug: "menu",
      state: "item-hover",
      reference: page(demo, { click: today }, { wait: 500 }, { hover: `${menuPopup} >> [data-slot=dropdown-menu-item] >> nth=1` }, { wait: 300 }),
      replica: { url: "/fixture/menu", setup: [{ click: ".ui-button" }, { wait: 500 }, { hover: ".ui-menu-item >> nth=1" }, { wait: 300 }] },
      parts: [
        {
          name: "Item",
          reference: `${menuPopup} >> [data-slot=dropdown-menu-item] >> nth=1`,
          replica: ".ui-menu-item >> nth=1",
          ignore: ["width", "background-color"],
        },
      ],
    },
    {
      slug: "button",
      state: "surface-focus-visible",
      reference: page(demo, { tabTo: today }, ...focused),
      replica: { url: "/fixture/button?variant=surface&size=sm&children=Today", setup: [{ tabTo: ".ui-button" }, ...focused] },
      parts: [{ name: "Button", reference: today, replica: ".ui-button", ignore: ["column-gap", "row-gap"] }],
    },
    {
      slug: "button",
      state: "primary-focus-visible",
      reference: page(demo, { tabTo: trial }, ...focused),
      replica: { url: "/fixture/button?variant=primary&size=sm&children=Start%20trial", setup: [{ tabTo: ".ui-button" }, ...focused] },
      parts: [{ name: "Button", reference: trial, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-xs-focus-visible",
      reference: page(demo, { tabTo: realtime }, ...focused),
      replica: { url: "/fixture/button?variant=ghost&size=xs&children=Realtime", setup: [{ tabTo: ".ui-button" }, ...focused] },
      parts: [{ name: "Button", reference: realtime, replica: ".ui-button", ignore: callSite }],
    },
    {
      slug: "button",
      state: "ghost-focus-visible",
      reference: page(`${site}/login`, blur, { tabTo: ghostLogin }, ...focused),
      replica: { url: "/fixture/button?variant=ghost&size=default&children=Continue", setup: [{ tabTo: ".ui-button" }, ...focused] },
      parts: [{ name: "Button", reference: ghostLogin, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: page(`${site}/login`, blur, { tabTo: "input[type=email]" }, ...focused),
      replica: { url: "/fixture/input?placeholder=Email%20address", setup: [{ tabTo: ".ui-input" }, ...focused] },
      parts: [{ name: "Input", reference: "input[type=email]", replica: ".ui-input" }],
    },
    {
      slug: "tabs",
      state: "slim-focus-visible",
      reference: page(demo, { tabTo: "[data-slot=tabs-trigger][data-active] >> nth=0" }, ...focused),
      replica: { url: "/fixture/tabs", setup: [{ tabTo: ".ui-tabs-tab[data-active]" }, ...focused] },
      parts: [{ name: "Active", reference: "[data-slot=tabs-trigger][data-active] >> nth=0", replica: ".ui-tabs-tab[data-active]" }],
    },
    {
      slug: "tabs",
      state: "slim-focus-pointer",
      reference: page(demo, { click: slimTab(1) }, { mouse: [0, 0] }, ...focused),
      replica: { url: "/fixture/tabs", setup: [{ click: ".ui-tabs-tab >> nth=1" }, { mouse: [0, 0] }, ...focused] },
      parts: [{ name: "Active", reference: slimTab(1), replica: ".ui-tabs-tab >> nth=1" }],
    },
    {
      slug: "tabs",
      state: "segmented-focus-visible",
      reference: page(site, ...reveal("[data-slot=marketing-tabs-list]"), { tabTo: segmentedTab(0) }, ...focused),
      replica: { url: "/fixture/tabs?variant=segmented", setup: [{ tabTo: ".ui-tabs-tab >> nth=0" }, ...focused] },
      parts: [{ name: "Tab", reference: segmentedTab(0), replica: ".ui-tabs-tab >> nth=0", ignore: ["padding-right", "width", "background-color"] }],
    },
    {
      slug: "tabs",
      state: "segmented-focus-pointer",
      reference: page(site, ...reveal("[data-slot=marketing-tabs-list]"), { click: segmentedTab(1) }, { mouse: [0, 0] }, ...focused),
      replica: { url: "/fixture/tabs?variant=segmented", setup: [{ click: ".ui-tabs-tab >> nth=1" }, { mouse: [0, 0] }, ...focused] },
      parts: [{ name: "Tab", reference: segmentedTab(1), replica: ".ui-tabs-tab >> nth=1", ignore: ["padding-right", "width", "background-color"] }],
    },
    {
      slug: "accordion",
      state: "trigger-focus-visible",
      reference: page(site, ...reveal("[data-slot=accordion]"), { tabTo: closedTrigger }, ...focused),
      replica: { url: "/fixture/accordion", setup: [{ tabTo: replicaClosedTrigger }, ...focused] },
      parts: [{ name: "Trigger", reference: closedTrigger, replica: replicaClosedTrigger, ignore: ["height"] }],
    },
    {
      slug: "accordion",
      state: "trigger-focus-pointer",
      reference: page(
        site,
        ...reveal("[data-slot=accordion]"),
        tag("[data-slot=accordion-item][data-closed] [data-slot=accordion-trigger]"),
        { click: "[data-probe]" },
        { mouse: [0, 0] },
        ...focused,
      ),
      replica: {
        url: "/fixture/accordion",
        setup: [tag(".ui-accordion > [data-closed] .ui-accordion-trigger"), { click: "[data-probe]" }, { mouse: [0, 0] }, ...focused],
      },
      parts: [{ name: "Trigger", reference: "[data-probe]", replica: "[data-probe]", ignore: ["height"] }],
    },
    {
      slug: "slider",
      state: "thumb-focus-visible",
      reference: page(site, ...reveal("[role=slider]"), { tabTo: "[role=slider] >> nth=0" }, ...focused),
      replica: { url: "/fixture/slider", setup: [{ tabTo: ".ui-slider-thumb" }, ...focused] },
      parts: [{ name: "Thumb", reference: "[role=slider] >> nth=0", replica: ".ui-slider-thumb" }],
    },
    {
      slug: "link",
      state: "accent",
      reference: page(`${site}/login`, blur),
      replica: { url: registerFixture },
      parts: [{ name: "Link", reference: register, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "accent-hover",
      reference: page(`${site}/login`, blur),
      replica: { url: registerFixture },
      force: ["hover"],
      parts: [{ name: "Link", reference: register, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "accent-focus-visible",
      reference: page(`${site}/login`, blur, { tabTo: register }, ...focused),
      replica: { url: registerFixture, setup: [{ tabTo: ".ui-link" }, ...focused] },
      parts: [{ name: "Link", reference: register, replica: ".ui-link" }],
    },
    {
      slug: "table",
      state: "bordered",
      reference: page(site, ...reveal("table")),
      replica: { url: "/components/table", setup: [borderedTable] },
      parts: [
        { name: "Row", reference: comparisonRow, replica: demoRow, ignore: ["width"] },
        { name: "Row Label", reference: `${comparisonRow} >> th`, replica: `${demoRow} >> .ui-table-cell >> nth=0`, ignore: ["width"] },
        { name: "Cell", reference: `${comparisonRow} >> td >> nth=1`, replica: `${demoRow} >> .ui-table-cell >> nth=1`, ignore: ["width", "text-align"] },
      ],
    },
    {
      slug: "select",
      state: "rest",
      reference: page(demo),
      replica: { url: "/fixture/select" },
      parts: [{ name: "Trigger", reference: today, replica: ".ui-select-trigger", ignore: ["width", "column-gap", "row-gap"] }],
    },
    {
      slug: "select",
      state: "open",
      reference: page(demo, { click: today }, { wait: 500 }),
      replica: { url: "/fixture/select", setup: [{ click: ".ui-select-trigger" }, { wait: 500 }] },
      parts: [
        { name: "Popup", reference: menuPopup, replica: ".ui-select-popup", ignore: ["height", "width"] },
        { name: "Item", reference: `${menuPopup} >> [data-slot=dropdown-menu-item] >> nth=1`, replica: ".ui-select-item:not([data-highlighted]):not([data-selected]) >> nth=0", ignore: ["width"] },
      ],
    },
    {
      slug: "separator",
      state: "horizontal",
      reference: page(demo, { click: today }, { wait: 500 }),
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Separator", reference: `${menuPopup} >> [data-slot=dropdown-menu-separator] >> nth=0`, replica: ".ui-separator" }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: page(site, { evaluate: tipReveal }, { wait: 400 }, { hover: "[data-slot=tooltip-trigger]:visible >> nth=0" }, { waitFor: "[data-slot=tooltip-content]" }, { wait: 600 }),
      replica: { url: "/fixture/tooltip", setup: [{ hover: ".ui-button" }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: "[data-slot=tooltip-content]", replica: ".ui-tooltip-popup", ignore: ["width", "height"] }],
    },
    {
      slug: "text",
      state: "display",
      reference: { url: site },
      replica: { url: `/fixture/text?variant=display&children=${encodeURIComponent("Everything you need to understand your visitors")}` },
      parts: [{ name: "Text", reference: "h2:visible >> nth=0", replica: ".ui-text", ignore: ["width", "height"] }],
    },
    {
      slug: "text",
      state: "title",
      reference: { url: `${site}/docs` },
      replica: { url: "/fixture/text?variant=title&children=Prerequisites" },
      parts: [{ name: "Text", reference: "h2:visible >> nth=0", replica: ".ui-text", ignore: ["width", "height"] }],
    },
  ],
} satisfies StyleTargets;
