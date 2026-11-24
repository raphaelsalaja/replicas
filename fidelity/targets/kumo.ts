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
const nav = [
  { items: [{ label: "Home", active: true }, { label: "Analytics & Logs" }, { label: "Domains" }] },
  { label: "Build", items: [{ label: "Compute" }, { label: "Storage" }] },
  { label: "Protect & Connect", items: [{ label: "Security" }, { label: "Zero Trust" }] },
];
const layoutFixture = `/fixture/settings-layout?spec=${encodeURIComponent(JSON.stringify({ height: 540, nav, sections: [] }))}`;
const replicaItem = '.ui-settings-layout-nav-item:has-text("Analytics & Logs")';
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

export default {
  style: "kumo",
  source: "Kumo UI docs at kumo-ui.com",
  platform: "web",
  login: "https://dash.cloudflare.com/login",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
    {
      slug: "settings-layout",
      state: "rest",
      reference: page("sidebar", { waitFor: sidebar }, away),
      replica: { url: layoutFixture, setup: [away] },
      parts: [
        { name: "Nav", reference: `${sidebar} > div`, replica: ".ui-settings-layout-nav", compareWidth: true, ignore: [...padding, "row-gap", "column-gap", "height"] },
        {
          name: "Inner",
          reference: `${sidebar} div[role=presentation] > div >> nth=0`,
          replica: ".ui-settings-layout-nav",
          ignore: ["height", "background-color", "box-shadow", "transition", "row-gap", "column-gap", "border-right-width", "border-right-style", "border-right-color"],
        },
        { name: "Group", reference: `${sidebar} ul:has(button[data-active=true])`, replica: ".ui-settings-layout-nav-group >> nth=0" },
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
      replica: { url: "/fixture/tabs", setup: keyboard(".ui-tabs-tab[data-active]") },
      parts: [{ name: "Active", reference: `${tabs} > [role=tab][data-active]`, replica: ".ui-tabs-tab[data-active]", ignore: ["background-color", "box-shadow"] }],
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
      parts: [{ name: "Textarea", reference: textarea, replica: ".ui-textarea", ignore: ["height"] }],
    },
    {
      slug: "textarea",
      state: "focus-visible",
      reference: page("input-area", ...keyboard(textarea)),
      replica: { url: "/fixture/textarea?placeholder=Placeholder", setup: keyboard(".ui-textarea") },
      parts: [{ name: "Textarea", reference: textarea, replica: ".ui-textarea", ignore: ["height"] }],
    },
    {
      slug: "link",
      state: "rest",
      reference: page("link", away),
      replica: { url: "/fixture/link?children=Visit%20Cloudflare&href=https%3A%2F%2Fcloudflare.com", setup: [away] },
      parts: [{ name: "Link", reference: link, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "hover",
      reference: page("link"),
      replica: { url: "/fixture/link?children=Visit%20Cloudflare&href=https%3A%2F%2Fcloudflare.com" },
      force: ["hover"],
      parts: [{ name: "Link", reference: link, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "focus-visible",
      reference: page("link", ...keyboard(link)),
      replica: { url: "/fixture/link?children=Visit%20Cloudflare&href=https%3A%2F%2Fcloudflare.com", setup: keyboard(".ui-link") },
      parts: [{ name: "Link", reference: link, replica: ".ui-link" }],
    },
    {
      slug: "select",
      state: "rest",
      reference: page("select", away),
      replica: { url: "/fixture/select", setup: [away] },
      parts: [
        { name: "Trigger", reference: select, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${select} > span:last-child`, replica: ".ui-select-trigger::after", ignore: ["background-color", ...text] },
      ],
    },
    {
      slug: "select",
      state: "hover",
      reference: page("select"),
      replica: { url: "/fixture/select" },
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
      replica: { url: "/fixture/select", setup: keyboard(".ui-select-trigger") },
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
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: tabs, replica: ".ui-tabs-list", ignore: ["box-shadow"] },
        {
          name: "Ring",
          reference: `${demo("tabs-segmented")} div:has(> [role=tablist])`,
          replica: ".ui-tabs-list",
          ignore: ["background-color", ...padding],
        },
        { name: "Tab", reference: `${tabs} > [role=tab]:not([data-active])`, replica: ".ui-tabs-tab:not([data-active])" },
        { name: "Active", reference: `${tabs} > [role=tab][data-active]`, replica: ".ui-tabs-tab[data-active]", ignore: ["background-color", "box-shadow"] },
        {
          name: "Indicator",
          reference: `${tabs} > [role=presentation]`,
          replica: ".ui-tabs-tab[data-active]",
          ignore: [...text, ...padding, "transition"],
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
      slug: "card",
      state: "layer",
      reference: page("layer-card", ...reveal("layer-card-basic")),
      parts: [
        { name: "Card", reference: card, replica: ".ui-card:has(> .ui-card-content)", ignore: ["height"] },
        { name: "Secondary", reference: `${card} > div:first-child`, replica: ".ui-card-title", ignore: ["height", "background-color", ...padding] },
        { name: "Primary", reference: `${card} > div:nth-child(2)`, replica: ".ui-card-content", ignore: ["height"] },
      ],
    },
  ],
} satisfies StyleTargets;
