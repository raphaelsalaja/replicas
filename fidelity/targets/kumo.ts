import type { Step, StyleTargets } from "../lib/types.ts";

const site = "https://kumo-ui.com/components";
const demo = (section: string) => `[data-vr-section="${section}"]`;
const page = (slug: string, ...setup: Step[]) => ({ url: `${site}/${slug}`, setup: [{ goto: `${site}/${slug}` }, { wait: 600 }, ...setup] });
const reveal = (section: string): Step[] => [
  { evaluate: `document.querySelector('${demo(section)}').scrollIntoView({ block: "center" })` },
  { wait: 600 },
];
const text = ["color", "font-size", "font-weight", "line-height", "letter-spacing", "font-feature-settings"];
const padding = ["padding-top", "padding-right", "padding-bottom", "padding-left"];

const secondary = `${demo("variant-secondary")} button[data-kumo-component=Button]`;
const ghost = `${demo("variant-ghost")} button[data-kumo-component=Button]`;
const tabs = `${demo("tabs-segmented")} [role=tablist]`;
const card = `${demo("layer-card-basic")} astro-island > div`;

const sidebar = "aside[data-variant=sidebar]";
const sidebarItem = `${sidebar} li:has(span:text-is("Analytics & Logs")) > button`;
const layoutFixture = "/fixture/settings-layout?specimen=SettingsLayout";
const replicaItem = '.ui-settings-layout-nav-item:has-text("Analytics & Logs")';
// The sidebar keeps a second pane and a folded list in the page, out of sight and inert.
const offstage: Step = { evaluate: `document.querySelectorAll("${sidebar} [inert]").forEach((hidden) => hidden.remove())` };
// The spinner is a bare svg, so it needs a parent to be read as a drawing.
const boxed: Step = {
  evaluate: `document.querySelectorAll('${demo("loader-basic")} astro-island > svg').forEach((svg) => {
    const box = document.createElement("span");
    box.className = "spinner-box";
    box.style.cssText = "display: inline-block; width: 24px; height: 24px";
    svg.replaceWith(box);
    box.append(svg);
    svg.pauseAnimations();
    svg.setCurrentTime(0);
  })`,
};
const away: Step = { mouse: [1270, 710] };

const input = `${demo("input-bare")} input`;
const switchOff = `${demo("switch-off")} [role=switch]`;
const checkbox = (section: string) => `${demo(section)} span[role=checkbox]`;
const radio = `${demo("radio-default")} span[role=radio]`;
const textarea = `${demo("input-area-bare")} textarea`;
const link = `${demo("link-external")} a`;
const select = `${demo("select-without-label")} button[role=combobox]`;
const keyboard = (selector: string): Step[] => [{ tabTo: selector }, { wait: 300 }];
const pointer = (selector: string): Step[] => [{ click: selector }, away, { wait: 300 }];
const arrowed: Step[] = [away, { press: "ArrowDown" }, { press: "ArrowUp" }, { wait: 300 }];

const freeze: Step = { evaluate: "document.getAnimations().filter((animation) => animation.timeline === document.timeline).forEach((animation) => { animation.pause(); animation.currentTime = 0; })" };
const menuTrigger = `${demo("dropdown-basic")} button[aria-haspopup=menu]`;
const menuPopup = "[role=menu][data-kumo-part=popup]";
const menuOpen = (trigger: string): Step[] => [{ click: trigger }, { waitFor: "[role=menu]" }, away, { wait: 500 }];
const slider = `${demo("slider-basic")} [role=group]`;
const meter = `${demo("meter-basic")} [role=meter]`;
const collapsibleTrigger = `${demo("collapsible-basic")} button[data-kumo-part=default-trigger]`;
const noBubble: Step = { evaluate: `document.querySelectorAll('${demo("slider-basic")} [data-index] > span:has(output)').forEach((bubble) => bubble.remove())` };
const crumbs = `${demo("breadcrumbs")} nav div[class*="sm:contents"]`;
const paginationNext = `${demo("pagination-basic")} nav button:not([disabled])`;
const table = `${demo("table-basic")} astro-island > div`;
const banner = `${demo("banner-default")} astro-island > div`;
const empty = `${demo("empty-basic")} astro-island > div`;
const tagInput = `${demo("tag-input")} div.flex-wrap`;

export default {
  style: "kumo",
  source: "Kumo UI docs at kumo-ui.com",
  platform: "web",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
    {
      slug: "settings-layout",
      state: "rest",
      reference: page("sidebar", { waitFor: sidebar }, offstage, away),
      replica: { url: layoutFixture, setup: [away] },
      parts: [
        { name: "Nav", reference: `${sidebar} > div`, replica: ".ui-settings-layout-nav", compareWidth: true, ignore: [...padding, "row-gap", "column-gap", "height"] },
        { name: "Group", reference: `${sidebar} ul:has(button[data-active=true])`, replica: ".ui-settings-layout-nav-group:has([data-active])" },
        { name: "NavLabel", reference: `${sidebar} div:text-is("Build")`, replica: '.ui-settings-layout-nav-label:text-is("Build")' },
        { name: "NavItem", reference: sidebarItem, replica: replicaItem },
        { name: "Active", reference: `${sidebar} button[data-active=true]`, replica: ".ui-settings-layout-nav-item[data-active]" },
      ],
    },
    {
      slug: "settings-layout",
      state: "nav-hover",
      reference: page("sidebar", { waitFor: sidebar }),
      replica: { url: layoutFixture },
      force: ["hover"],
      parts: [{ name: "NavItem", reference: sidebarItem, replica: replicaItem }],
    },
    {
      slug: "settings-layout",
      state: "nav-focus-visible",
      reference: page("sidebar", { waitFor: sidebar }, { tabTo: sidebarItem }, { wait: 300 }),
      replica: { url: layoutFixture, setup: [{ tabTo: replicaItem }, { wait: 300 }] },
      parts: [{ name: "NavItem", reference: sidebarItem, replica: replicaItem }],
    },
    {
      slug: "settings-layout",
      state: "nav-focus-pointer",
      reference: page("sidebar", { waitFor: sidebar }, { click: sidebarItem }, away, { wait: 300 }),
      replica: { url: layoutFixture, setup: [{ click: replicaItem }, away, { wait: 300 }] },
      parts: [{ name: "NavItem", reference: sidebarItem, replica: replicaItem }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: page("button"),
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Secondary" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: page("button"),
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Secondary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: page("button"),
      replica: { url: "/fixture/button?variant=ghost&size=base&children=Ghost" },
      force: ["hover"],
      parts: [{ name: "Button", reference: ghost, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-focus-visible",
      reference: page("button", ...keyboard(secondary)),
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Secondary", setup: keyboard(".ui-button") },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-focus-pointer",
      reference: page("button", ...pointer(secondary)),
      replica: { url: "/fixture/button?variant=secondary&size=base&children=Secondary", setup: pointer(".ui-button") },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: page("input", ...keyboard(input)),
      replica: { url: "/fixture/input?size=base&placeholder=Search...", setup: keyboard(".ui-input") },
      parts: [{ name: "Input", reference: input, replica: ".ui-input" }],
    },
    {
      slug: "input",
      state: "focus-pointer",
      reference: page("input", ...pointer(input)),
      replica: { url: "/fixture/input?size=base&placeholder=Search...", setup: pointer(".ui-input") },
      parts: [{ name: "Input", reference: input, replica: ".ui-input" }],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: page("switch", ...keyboard(switchOff)),
      replica: { url: "/fixture/switch", setup: keyboard(".ui-switch") },
      parts: [{ name: "Track", reference: switchOff, replica: ".ui-switch" }],
    },
    {
      slug: "switch",
      state: "focus-pointer",
      reference: page("switch", ...pointer(switchOff)),
      replica: { url: "/fixture/switch?checked=false", setup: pointer(".ui-switch") },
      parts: [{ name: "Track", reference: switchOff, replica: ".ui-switch" }],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: page("tabs", ...reveal("tabs-segmented"), ...keyboard(`${tabs} > [role=tab][data-active]`)),
      replica: { url: "/fixture/tabs?specimen=Tabs", setup: keyboard(".ui-tabs-tab[data-selected]") },
      parts: [{ name: "Active", reference: `${tabs} > [role=tab][data-active]`, replica: ".ui-tabs-tab[data-selected]", ignore: ["background-color", "box-shadow"] }],
    },
    {
      slug: "checkbox",
      state: "unchecked",
      reference: page("checkbox", away),
      replica: { url: "/fixture/checkbox", setup: [away] },
      parts: [{ name: "Box", reference: checkbox("checkbox-default"), replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "unchecked-hover",
      reference: page("checkbox"),
      replica: { url: "/fixture/checkbox" },
      force: ["hover"],
      parts: [{ name: "Box", reference: checkbox("checkbox-default"), replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "checked",
      reference: page("checkbox", away),
      replica: { url: "/fixture/checkbox?defaultChecked=true", setup: [away] },
      parts: [
        { name: "Box", reference: checkbox("checkbox-checked"), replica: ".ui-checkbox" },
        { name: "Indicator", reference: `${checkbox("checkbox-checked")} > span`, replica: ".ui-checkbox-indicator" },
      ],
    },
    {
      slug: "checkbox",
      state: "unchecked-focus-visible",
      reference: page("checkbox", ...keyboard(checkbox("checkbox-default"))),
      replica: { url: "/fixture/checkbox", setup: keyboard(".ui-checkbox") },
      parts: [{ name: "Box", reference: checkbox("checkbox-default"), replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "focus-pointer",
      reference: page("checkbox", ...pointer(checkbox("checkbox-default"))),
      replica: { url: "/fixture/checkbox?checked=false", setup: pointer(".ui-checkbox") },
      parts: [{ name: "Box", reference: checkbox("checkbox-default"), replica: ".ui-checkbox" }],
    },
    {
      slug: "radio-group",
      state: "rest",
      reference: page("radio", away),
      replica: { url: "/fixture/radio-group", setup: [away] },
      parts: [
        { name: "Checked", reference: `${radio}[aria-checked=true]`, replica: ".ui-radio-group-item[data-checked]" },
        { name: "Indicator", reference: `${radio}[aria-checked=true] > span > span`, replica: ".ui-radio-group-indicator" },
        { name: "Unchecked", reference: `${radio}[aria-checked=false]`, replica: ".ui-radio-group-item:not([data-checked])" },
      ],
    },
    {
      slug: "radio-group",
      state: "focus-visible",
      reference: page("radio", { click: `${radio}[aria-checked=true]` }, ...arrowed),
      replica: { url: "/fixture/radio-group", setup: [{ click: ".ui-radio-group-item[data-checked]" }, ...arrowed] },
      parts: [{ name: "Checked", reference: `${radio}[aria-checked=true]`, replica: ".ui-radio-group-item[data-checked]" }],
    },
    {
      slug: "textarea",
      state: "rest",
      reference: page("input-area", away),
      replica: { url: "/fixture/textarea?placeholder=Placeholder", setup: [away] },
      parts: [{ name: "Textarea", reference: textarea, replica: ".ui-textarea" }],
    },
    {
      slug: "textarea",
      state: "focus-visible",
      reference: page("input-area", ...keyboard(textarea)),
      replica: { url: "/fixture/textarea?placeholder=Placeholder", setup: keyboard(".ui-textarea") },
      parts: [{ name: "Textarea", reference: textarea, replica: ".ui-textarea" }],
    },
    {
      slug: "link",
      state: "rest",
      reference: page("link", away),
      replica: { url: "/fixture/link?external=true&children=Visit%20Cloudflare&href=https%3A%2F%2Fcloudflare.com", setup: [away] },
      parts: [{ name: "Link", reference: link, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "hover",
      reference: page("link"),
      replica: { url: "/fixture/link?external=true&children=Visit%20Cloudflare&href=https%3A%2F%2Fcloudflare.com" },
      force: ["hover"],
      parts: [{ name: "Link", reference: link, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "focus-visible",
      reference: page("link", ...keyboard(link)),
      replica: { url: "/fixture/link?external=true&children=Visit%20Cloudflare&href=https%3A%2F%2Fcloudflare.com", setup: keyboard(".ui-link") },
      parts: [{ name: "Link", reference: link, replica: ".ui-link" }],
    },
    {
      slug: "select",
      state: "rest",
      reference: page("select", away),
      replica: { url: "/fixture/select?specimen=Select", setup: [away] },
      parts: [
        { name: "Trigger", reference: select, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${select} > span:last-child`, replica: ".ui-select-trigger::after", ignore: ["background-color", ...text] },
      ],
    },
    {
      slug: "select",
      state: "hover",
      reference: page("select"),
      replica: { url: "/fixture/select?specimen=Select" },
      force: ["hover"],
      parts: [
        { name: "Trigger", reference: select, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${select} > span:last-child`, replica: ".ui-select-trigger::after", ignore: ["background-color", ...text] },
      ],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: page("select", ...keyboard(select)),
      replica: { url: "/fixture/select?specimen=Select", setup: keyboard(".ui-select-trigger") },
      parts: [
        { name: "Trigger", reference: select, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${select} > span:last-child`, replica: ".ui-select-trigger::after", ignore: ["background-color", ...text] },
      ],
    },
    {
      slug: "input",
      state: "rest",
      reference: page("input"),
      replica: { url: "/fixture/input?size=base&placeholder=Search..." },
      parts: [{ name: "Input", reference: `${demo("input-bare")} input`, replica: ".ui-input" }],
    },
    {
      slug: "switch",
      state: "off",
      reference: page("switch"),
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: `${demo("switch-off")} [role=switch]`, replica: ".ui-switch" },
        { name: "Thumb", reference: `${demo("switch-off")} [role=switch] > div`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: page("switch"),
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${demo("switch-on")} [role=switch]`, replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: `${demo("switch-on")} [role=switch] > div`, replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "segmented",
      reference: page("tabs", ...reveal("tabs-segmented")),
      replica: { url: "/fixture/tabs?specimen=Tabs" },
      parts: [
        { name: "List", reference: tabs, replica: ".ui-tabs-list", ignore: ["background-color", "box-shadow"] },
        {
          name: "Ring",
          reference: `${demo("tabs-segmented")} div:has(> [role=tablist])`,
          replica: ".ui-tabs-list",
          ignore: ["background-color", ...padding],
        },
        { name: "Tab", reference: `${tabs} > [role=tab]:not([data-active])`, replica: ".ui-tabs-tab:not([data-selected])" },
        { name: "Active", reference: `${tabs} > [role=tab][data-active]`, replica: ".ui-tabs-tab[data-selected]", ignore: ["background-color", "box-shadow"] },
        {
          name: "Indicator",
          reference: `${tabs} > [role=presentation]`,
          replica: ".ui-tabs-indicator",
          ignore: text,
        },
      ],
    },
    {
      slug: "badge",
      state: "primary",
      reference: page("badge"),
      replica: { url: "/fixture/badge?variant=primary&children=Primary" },
      parts: [{ name: "Badge", reference: `${demo("badge-semantic-variants")} span[data-kumo-component=Badge]:text-is("Primary")`, replica: ".ui-badge" }],
    },
    {
      slug: "badge",
      state: "secondary",
      reference: page("badge"),
      replica: { url: "/fixture/badge?variant=secondary&children=Secondary" },
      parts: [{ name: "Badge", reference: `${demo("badge-semantic-variants")} span[data-kumo-component=Badge]:text-is("Secondary")`, replica: ".ui-badge" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: page("dropdown", ...menuOpen(menuTrigger)),
      replica: { url: "/fixture/menu?specimen=Menu", setup: menuOpen(".ui-button") },
      parts: [
        { name: "Popup", reference: menuPopup, replica: ".ui-menu-popup" },
        { name: "Item", reference: `${menuPopup} [role=menuitem] >> nth=1`, replica: ".ui-menu-item >> nth=1" },
      ],
    },
    {
      slug: "menu",
      state: "highlighted-focus-visible",
      reference: page("dropdown", ...menuOpen(menuTrigger), { press: "ArrowDown" }, { wait: 300 }),
      replica: { url: "/fixture/menu?specimen=Menu", setup: [...menuOpen(".ui-button"), { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Highlighted", reference: `${menuPopup} [role=menuitem][data-highlighted]`, replica: ".ui-menu-item[data-highlighted]" }],
    },
    {
      slug: "select",
      state: "open",
      reference: page("select", { click: select }, { waitFor: "[role=listbox]" }, away, { wait: 500 }),
      replica: { url: "/fixture/select?specimen=Select", setup: [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, away, { wait: 500 }] },
      parts: [
        { name: "Popup", reference: "[role=listbox] >> xpath=..", replica: ".ui-select-popup" },
        { name: "Item", reference: "[role=listbox] [role=option] >> nth=1", replica: ".ui-select-item >> nth=1" },
      ],
    },
    {
      slug: "select",
      state: "highlighted-focus-visible",
      reference: page("select", { click: select }, { waitFor: "[role=listbox]" }, away, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }),
      replica: {
        url: "/fixture/select?specimen=Select",
        setup: [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, away, { wait: 500 }, { press: "ArrowDown" }, { wait: 300 }],
      },
      parts: [{ name: "Highlighted", reference: "[role=listbox] [role=option][data-highlighted]", replica: ".ui-select-item[data-highlighted]" }],
    },
    {
      slug: "combobox",
      state: "open",
      reference: page("combobox", { click: `${demo("combobox")} input` }, { waitFor: "[role=listbox]" }, away, { wait: 500 }),
      replica: { url: "/fixture/combobox?specimen=Combobox", setup: [{ click: ".ui-combobox-input" }, { waitFor: ".ui-combobox-popup" }, away, { wait: 500 }] },
      parts: [
        { name: "Popup", reference: "[role=listbox] >> xpath=..", replica: ".ui-combobox-popup" },
        { name: "Item", reference: "[role=listbox] [role=option] >> nth=1", replica: ".ui-combobox-item >> nth=1" },
      ],
    },
    {
      slug: "popover",
      state: "open",
      reference: page("popover", { click: `${demo("popover-basic")} button` }, { waitFor: "[role=dialog]" }, away, { wait: 500 }),
      replica: { url: "/fixture/popover?specimen=Popover", setup: [{ click: ".ui-button" }, { waitFor: ".ui-popover-popup" }, away, { wait: 500 }] },
      parts: [
        { name: "Popup", reference: "[role=dialog][data-kumo-part=popup]", replica: ".ui-popover-popup" },
        { name: "Title", reference: "[role=dialog][data-kumo-part=popup] h2", replica: ".ui-popover-title" },
        { name: "Description", reference: "[role=dialog][data-kumo-part=popup] p", replica: ".ui-popover-description" },
      ],
    },
    {
      slug: "dialog",
      state: "open",
      reference: page("dialog", { click: `${demo("dialog-basic")} button` }, { waitFor: "[role=dialog]" }, away, { wait: 500 }),
      replica: { url: "/fixture/dialog?specimen=Dialog", setup: [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, away, { wait: 500 }] },
      parts: [
        { name: "Popup", reference: "[role=dialog]", replica: ".ui-dialog-popup", ignore: padding },
        { name: "Title", reference: "[role=dialog] h2", replica: ".ui-dialog-title" },
      ],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: page("tooltip", ...reveal("tooltip-basic"), { hover: `${demo("tooltip-basic")} button` }, { waitFor: ".kumo-tooltip-popup" }, { wait: 500 }),
      replica: { url: "/fixture/tooltip?specimen=Tooltip", setup: [{ hover: ".ui-button" }, { waitFor: ".ui-tooltip-popup" }, { wait: 500 }] },
      parts: [{ name: "Popup", reference: ".kumo-tooltip-popup", replica: ".ui-tooltip-popup" }],
    },
    {
      slug: "toast",
      state: "open",
      reference: page("toast", ...reveal("toast-basic"), { click: `${demo("toast-basic")} button` }, { waitFor: "[role=region] [role=dialog]" }, away, { wait: 800 }),
      replica: { url: "/fixture/toast?specimen=Toast", setup: [{ click: ".ui-button" }, { waitFor: ".ui-toast" }, away, { wait: 800 }] },
      parts: [{ name: "Toast", reference: "[role=region] [role=dialog] [data-kumo-part=surface]", replica: ".ui-toast", ignore: ["transform", "transition"] }],
    },
    {
      slug: "slider",
      state: "rest",
      reference: page("slider", ...reveal("slider-basic"), noBubble, away),
      replica: { url: "/fixture/slider", setup: [away] },
      parts: [
        { name: "Label", reference: `${slider} > div:first-child`, replica: ".ui-slider-label" },
        { name: "Control", reference: `${slider} > div:nth-child(2)`, replica: ".ui-slider-control" },
        { name: "Indicator", reference: `${slider} [data-base-ui-slider-indicator]`, replica: ".ui-slider-indicator" },
        { name: "Thumb", reference: `${slider} [data-index="0"]`, replica: ".ui-slider-thumb" },
        { name: "Grip", reference: `${slider} [data-index="0"] > span:first-child`, replica: ".ui-slider-thumb::after" },
      ],
    },
    {
      slug: "slider",
      state: "focus-visible",
      reference: page("slider", ...reveal("slider-basic"), noBubble, ...keyboard(`${slider} input[type=range]`)),
      replica: { url: "/fixture/slider", setup: keyboard(".ui-slider-thumb input") },
      parts: [
        { name: "Thumb", reference: `${slider} [data-index="0"]`, replica: ".ui-slider-thumb" },
        { name: "Grip", reference: `${slider} [data-index="0"] > span:first-child`, replica: ".ui-slider-thumb::after" },
      ],
    },
    {
      slug: "meter",
      state: "rest",
      reference: page("meter", ...reveal("meter-basic")),
      replica: { url: "/fixture/meter?label=storage-used" },
      parts: [
        { name: "Label", reference: `${meter} span[role=presentation]:has-text("Storage")`, replica: ".ui-meter-label" },
        { name: "Value", reference: `${meter} span.tabular-nums`, replica: ".ui-meter-value" },
        { name: "Track", reference: `${meter} > div.relative`, replica: ".ui-meter-track" },
        { name: "Indicator", reference: `${meter} > div.relative > div`, replica: ".ui-meter-indicator" },
      ],
    },
    {
      slug: "breadcrumbs",
      state: "rest",
      reference: page("breadcrumbs", ...reveal("breadcrumbs")),
      replica: { url: "/fixture/breadcrumbs?specimen=Breadcrumbs" },
      parts: [
        { name: "List", reference: `${demo("breadcrumbs")} nav`, replica: ".ui-breadcrumbs-list" },
        { name: "Link", reference: `${crumbs} > a`, replica: ".ui-breadcrumbs-link" },
        { name: "Separator", reference: `${crumbs} > span`, replica: ".ui-breadcrumbs-separator" },
        { name: "Page", reference: `${crumbs} > div`, replica: ".ui-breadcrumbs-page" },
      ],
    },
    {
      slug: "pagination",
      state: "rest",
      reference: page("pagination", ...reveal("pagination-basic"), away),
      replica: { url: "/fixture/pagination?specimen=Pagination", setup: [away] },
      parts: [{ name: "Button", reference: paginationNext, replica: ".ui-pagination-button[data-direction=next]", ignore: ["border-top-right-radius", "border-bottom-right-radius"] }],
    },
    {
      slug: "pagination",
      state: "hover",
      reference: page("pagination", ...reveal("pagination-basic")),
      replica: { url: "/fixture/pagination?specimen=Pagination" },
      force: ["hover"],
      parts: [{ name: "Button", reference: paginationNext, replica: ".ui-pagination-button[data-direction=next]", ignore: ["border-top-right-radius", "border-bottom-right-radius"] }],
    },
    {
      slug: "pagination",
      state: "focus-visible",
      reference: page("pagination", ...reveal("pagination-basic"), ...keyboard(paginationNext)),
      replica: { url: "/fixture/pagination?specimen=Pagination", setup: keyboard(".ui-pagination-button[data-direction=next]") },
      parts: [{ name: "Button", reference: paginationNext, replica: ".ui-pagination-button[data-direction=next]", ignore: ["border-top-right-radius", "border-bottom-right-radius"] }],
    },
    {
      slug: "tag-input",
      state: "rest",
      reference: page("tag-input", ...reveal("tag-input"), away),
      replica: { url: "/fixture/tag-input?specimen=TagInput", setup: [away] },
      parts: [
        { name: "Frame", reference: tagInput, replica: ".ui-tag-input" },
        { name: "Chip", reference: `${tagInput} > span >> nth=0`, replica: ".ui-tag-input-chip >> nth=0" },
      ],
    },
    {
      slug: "tag-input",
      state: "placeholder",
      reference: page("tag-input", ...reveal("tag-input"), away),
      replica: { url: "/fixture/tag-input?placeholder=name%40example.com", setup: [away] },
      parts: [{ name: "Input", reference: `${tagInput} > input`, replica: ".ui-tag-input-input" }],
    },
    {
      slug: "tag-input",
      state: "focus-visible",
      reference: page("tag-input", ...reveal("tag-input"), ...keyboard(`${tagInput} > input`)),
      replica: { url: "/fixture/tag-input?specimen=TagInput", setup: keyboard(".ui-tag-input-input") },
      parts: [{ name: "Frame", reference: tagInput, replica: ".ui-tag-input" }],
    },
    {
      slug: "table",
      state: "rest",
      reference: page("table", ...reveal("table-basic")),
      replica: { url: "/fixture/table?specimen=Table" },
      parts: [
        { name: "Container", reference: table, replica: ".ui-table-container" },
        { name: "Head", reference: `${table} th >> nth=0`, replica: ".ui-table-head >> nth=0" },
        { name: "Cell", reference: `${table} td >> nth=0`, replica: ".ui-table-cell >> nth=0" },
      ],
    },
    {
      slug: "banner",
      state: "info",
      reference: page("banner", ...reveal("banner-default")),
      replica: { url: "/fixture/banner?specimen=Banner" },
      parts: [
        { name: "Banner", reference: banner, replica: ".ui-banner" },
        { name: "Title", reference: `${banner} p.font-medium`, replica: ".ui-banner-title" },
        { name: "Description", reference: `${banner} div.text-sm`, replica: ".ui-banner-description" },
      ],
    },
    {
      slug: "empty",
      state: "rest",
      reference: page("empty", ...reveal("empty-basic")),
      replica: { url: "/fixture/empty?specimen=Empty" },
      parts: [
        { name: "Empty", reference: empty, replica: ".ui-empty" },
        { name: "Title", reference: `${empty} h2`, replica: ".ui-empty-title" },
        { name: "Description", reference: `${empty} p`, replica: ".ui-empty-description" },
      ],
    },
    {
      slug: "skeleton",
      state: "line",
      reference: page("skeleton-line", ...reveal("skeleton-line"), freeze),
      replica: { url: "/fixture/skeleton?variant=text&width=200px", setup: [freeze] },
      parts: [{ name: "Line", reference: `${demo("skeleton-line")} .skeleton-line`, replica: ".ui-skeleton", ignore: ["transform"] }],
    },
    {
      slug: "card",
      state: "layer",
      reference: page("layer-card", ...reveal("layer-card-basic")),
      replica: { url: "/fixture/card?specimen=Card" },
      parts: [
        { name: "Card", reference: card, replica: ".ui-card:has(> .ui-card-content)" },
        { name: "Secondary", reference: `${card} > div:first-child`, replica: ".ui-card-title", ignore: ["height", "background-color", ...padding] },
        { name: "Primary", reference: `${card} > div:nth-child(2)`, replica: ".ui-card-content" },
      ],
    },
    {
      slug: "label",
      state: "rest",
      reference: page("label", ...reveal("label-basic")),
      replica: { url: "/fixture/label?children=Default%20Label" },
      parts: [{ name: "Label", reference: `${demo("label-basic")} label >> nth=0`, replica: ".ui-label" }],
    },
    {
      slug: "collapsible",
      state: "rest",
      reference: page("collapsible", ...reveal("collapsible-basic"), away),
      replica: { url: "/fixture/collapsible?specimen=Collapsible", setup: [away] },
      parts: [{ name: "Trigger", reference: collapsibleTrigger, replica: ".ui-collapsible-trigger" }],
    },
    {
      slug: "collapsible",
      state: "focus-visible",
      reference: page("collapsible", ...reveal("collapsible-basic"), ...keyboard(collapsibleTrigger)),
      replica: { url: "/fixture/collapsible?specimen=Collapsible", setup: keyboard(".ui-collapsible-trigger") },
      parts: [{ name: "Trigger", reference: collapsibleTrigger, replica: ".ui-collapsible-trigger" }],
    },
    {
      slug: "button-group",
      state: "rest",
      reference: page("button-group", ...reveal("basic")),
      replica: { url: "/fixture/button-group?specimen=ButtonGroup" },
      parts: [{ name: "Group", reference: `${demo("basic")} [role=group]`, replica: ".ui-button-group" }],
    },
    {
      slug: "spinner",
      state: "rest",
      reference: page("loader", ...reveal("loader-basic"), boxed, freeze),
      replica: { url: "/fixture/spinner", setup: [freeze] },
      parts: [{ name: "Spinner", reference: `${demo("loader-basic")} .spinner-box >> nth=0`, replica: ".ui-spinner", compareWidth: true }],
    },
    {
      slug: "text",
      state: "rest",
      reference: page("text", ...reveal("text-variants")),
      replica: { url: "/fixture/text?children=Body" },
      parts: [{ name: "Text", reference: `${demo("text-variants")} p >> nth=0`, replica: ".ui-text" }],
    },
    {
      slug: "input-group",
      state: "rest",
      reference: page("input-group", ...reveal("input-group"), { waitFor: `${demo("input-group")} [data-slot=input-group-addon-end] svg` }),
      replica: { url: "/fixture/input-group?specimen=InputGroup" },
      parts: [{ name: "Group", reference: `${demo("input-group")} [data-slot=input-group]`, replica: ".ui-input-group" }],
    },
    {
      slug: "toolbar",
      state: "rest",
      reference: page("toolbar", ...reveal("toolbar")),
      replica: { url: "/fixture/toolbar?specimen=Toolbar" },
      parts: [{ name: "Toolbar", reference: `${demo("toolbar")} [role=toolbar]`, replica: ".ui-toolbar" }],
    },
    {
      slug: "autocomplete",
      state: "rest",
      reference: page("autocomplete", ...reveal("autocomplete")),
      replica: { url: "/fixture/autocomplete?specimen=Autocomplete" },
      parts: [{ name: "Input", reference: `${demo("autocomplete")} input >> nth=0`, replica: ".ui-autocomplete-input" }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: page("command-palette", { click: `${demo("command-palette-basic")} button` }, { waitFor: "[role=dialog] [role=listbox]" }, away, { wait: 600 }),
      replica: { url: "/fixture/command-palette?specimen=CommandPalette", setup: [{ click: ".ui-button" }, { waitFor: ".ui-command-palette" }, away, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "[role=dialog]:has([role=listbox])", replica: ".ui-command-palette" },
        { name: "Search", reference: "[role=dialog] div.flex.items-center.gap-3 >> nth=0", replica: ".ui-command-palette-input-group" },
        { name: "Input", reference: "[role=dialog] input[role=combobox]", replica: ".ui-command-palette-input", ignore: ["width"] },
        { name: "Group Label", reference: "[role=dialog] [role=group] >> nth=0 >> div >> nth=0", replica: ".ui-command-palette-group-label >> nth=0", ignore: ["width"] },
        { name: "Highlighted Item", reference: "[role=dialog] [role=option][data-highlighted]", replica: ".ui-command-palette-item[data-highlighted]", ignore: ["width"] },
        { name: "Item", reference: "[role=dialog] [role=option]:not([data-highlighted]) >> nth=0", replica: ".ui-command-palette-item:not([data-highlighted]) >> nth=0", ignore: ["width"] },
      ],
    },
    {
      slug: "command-palette",
      state: "item-highlighted",
      reference: page("command-palette", { click: `${demo("command-palette-basic")} button` }, { waitFor: "[role=dialog] [role=listbox]" }, away, { press: "ArrowDown" }, { wait: 400 }),
      replica: { url: "/fixture/command-palette?specimen=CommandPalette", setup: [{ click: ".ui-button" }, { waitFor: ".ui-command-palette" }, away, { press: "ArrowDown" }, { wait: 400 }] },
      parts: [{ name: "Highlighted Item", reference: "[role=dialog] [role=option][data-highlighted]", replica: ".ui-command-palette-item[data-highlighted]", ignore: ["width"] }],
    },
    {
      slug: "fieldset",
      state: "rest",
      reference: page("checkbox", ...reveal("checkbox-group")),
      replica: { url: "/fixture/fieldset?specimen=Fieldset" },
      parts: [
        { name: "Fieldset", reference: `${demo("checkbox-group")} fieldset >> nth=0`, replica: ".ui-fieldset" },
        { name: "Legend", reference: `${demo("checkbox-group")} fieldset > :first-child`, replica: ".ui-fieldset-legend" },
      ],
    },
    {
      slug: "data-table",
      state: "rest",
      reference: page("table", ...reveal("table-basic")),
      replica: { url: "/fixture/data-table?specimen=DataTable" },
      parts: [
        { name: "Container", reference: table, replica: ".ui-table-container" },
        { name: "Head", reference: `${table} th >> nth=0`, replica: ".ui-table-head >> nth=0" },
        { name: "Cell", reference: `${table} td >> nth=0`, replica: ".ui-table-cell >> nth=0" },
      ],
    },
  ],
} satisfies StyleTargets;
