import type { StyleTargets } from "../lib/types.ts";

const docs = "https://palermo.tryprofound.com/docs";
const variant = (label: string) => `[data-component-preview] button:not([disabled]):has-text("${label}")`;
const gutter = ["padding-left", "padding-right"];
const text = ["font-size", "font-weight", "line-height"];
const box = [
  "height",
  "min-height",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  ...["top", "right", "bottom", "left"].flatMap((side) => [`border-${side}-width`, `border-${side}-style`, `border-${side}-color`]),
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-right-radius",
  "border-bottom-left-radius",
  "background-color",
  "box-shadow",
];
const offSwitch = 'label:has(span[title="Weekly email digest"]) button[role=switch]';
const onSwitch = 'label:has(span[title="Slack alerts"]) button[role=switch]';
const brand = 'input[placeholder="Acme"]';
const badge = '[data-component-preview] div:has(> span:text-is("default"))';
const card = '[data-component-preview] div:has(> h3:text-is("Share of voice"))';
const review = '[role=tablist][aria-label="Review"]';
const preview = "[data-component-preview]";
const focused = [{ wait: 300 }];
const away = { mouse: [0, 0] as [number, number] };
const checkbox = (state: string) => `${preview} button[role=checkbox][data-state=${state}]:not([disabled]) >> nth=0`;
const radio = (state: string) => `${preview} [role=radiogroup] >> nth=0 >> button[role=radio][data-state=${state}] >> nth=0`;
const note = `${preview} textarea[placeholder="Add a note for your team"]`;
const warning = `${preview} [role=status]:has-text("Shopify is not enabled")`;
const neutral = `${preview} [role=status]:has-text("Migrated from Projects v1")`;
const enabled = `${preview} div.rounded-full:text-is("Enabled") >> nth=0`;
const stage = ".demo-stage >> nth=0";
const freeze = { evaluate: "document.getAnimations().filter((animation) => animation.timeline === document.timeline).forEach((animation) => { animation.pause(); animation.currentTime = 0; })" };
const regularGroup = { evaluate: "document.querySelector('.demo-stage .ui-toggle-group-group')?.setAttribute('data-size', 'regular')" };
const group = `${preview} [role=group][data-orientation=horizontal] >> nth=0`;
const menuTrigger = `${preview} button[aria-haspopup=menu] >> nth=0`;
const tooltip = "[data-radix-popper-content-wrapper] .backdrop-blur-xs >> nth=0";
const popover = "[data-radix-popper-content-wrapper] [role=dialog]";
const hoverCard = "[data-radix-popper-content-wrapper] > div";
const empty = `${preview} div.text-center:has(> svg) >> nth=0`;

export default {
  style: "palermo",
  source: "Palermo design system docs",
  platform: "web",
  login: "https://app.tryprofound.com",
  theme: { mode: "storage", key: "theme", light: "light", dark: "dark" },
  targets: [
    {
      slug: "button",
      state: "primary",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=primary&size=regular&children=Primary" },
      parts: [{ name: "Button", reference: variant("Primary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=primary&size=regular&children=Primary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: variant("Primary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=regular&children=Secondary" },
      parts: [{ name: "Button", reference: variant("Secondary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=regular&children=Secondary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: variant("Secondary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: { url: `${docs}/button` },
      replica: { url: "/fixture/button?variant=ghost&size=regular&children=Ghost" },
      force: ["hover"],
      parts: [{ name: "Button", reference: variant("Ghost"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${docs}/input` },
      replica: { url: "/fixture/input?placeholder=Acme" },
      parts: [
        { name: "Field", reference: `div:has(> ${brand})`, replica: ".ui-input", ignore: gutter },
        { name: "Text", reference: brand, replica: ".ui-input", ignore: box },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: `${docs}/switch` },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: offSwitch, replica: ".ui-switch", ignore: ["transition"] },
        { name: "Thumb", reference: `${offSwitch} [data-slot=switch-thumb]`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: `${docs}/switch` },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: onSwitch, replica: ".ui-switch[data-checked]", ignore: ["transition"] },
        { name: "Thumb", reference: `${onSwitch} [data-slot=switch-thumb]`, replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${docs}/tabs` },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: review, replica: ".ui-tabs-list" },
        { name: "Active", reference: `${review} [role=tab][data-state=active]`, replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: `${review} [role=tab][data-state=inactive]`, replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      state: "default",
      reference: { url: `${docs}/badge` },
      replica: { url: "/fixture/badge?children=default" },
      parts: [
        { name: "Badge", reference: badge, replica: ".ui-badge", ignore: text },
        { name: "Label", reference: `${badge} > span`, replica: ".ui-badge", ignore: box },
      ],
    },
    {
      slug: "card",
      state: "primary",
      reference: { url: `${docs}/card` },
      replica: { url: "/fixture/card?variant=primary" },
      parts: [
        { name: "Card", reference: card, replica: ".ui-card", ignore: ["height"] },
        { name: "Title", reference: `${card} > h3`, replica: ".ui-card-title" },
        { name: "Description", reference: `${card} > p`, replica: ".ui-card-description", ignore: ["height"] },
      ],
    },
    {
      slug: "button",
      state: "primary-focus-visible",
      reference: { url: `${docs}/button`, setup: [{ tabTo: variant("Primary") }, ...focused] },
      replica: { url: "/fixture/button?variant=primary&size=regular&children=Primary", setup: [{ tabTo: ".ui-button" }, ...focused] },
      parts: [{ name: "Button", reference: variant("Primary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary-focus-visible",
      reference: { url: `${docs}/button`, setup: [{ tabTo: variant("Secondary") }, ...focused] },
      replica: { url: "/fixture/button?variant=secondary&size=regular&children=Secondary", setup: [{ tabTo: ".ui-button" }, ...focused] },
      parts: [{ name: "Button", reference: variant("Secondary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary-focus-pointer",
      reference: { url: `${docs}/button`, setup: [{ click: variant("Secondary") }, away, ...focused] },
      replica: { url: "/fixture/button?variant=secondary&size=regular&children=Secondary", setup: [{ click: ".ui-button" }, away, ...focused] },
      parts: [{ name: "Button", reference: variant("Secondary"), replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: `${docs}/input`, setup: [{ tabTo: brand }, ...focused] },
      replica: { url: "/fixture/input?placeholder=Acme", setup: [{ tabTo: ".ui-input" }, ...focused] },
      parts: [
        { name: "Field", reference: `div:has(> ${brand})`, replica: ".ui-input", ignore: gutter },
        { name: "Text", reference: brand, replica: ".ui-input", ignore: box },
      ],
    },
    {
      slug: "switch",
      state: "off-hover",
      reference: { url: `${docs}/switch` },
      replica: { url: "/fixture/switch" },
      force: ["hover"],
      parts: [{ name: "Track", reference: offSwitch, replica: ".ui-switch", ignore: ["transition"] }],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: { url: `${docs}/switch`, setup: [{ tabTo: offSwitch }, ...focused] },
      replica: { url: "/fixture/switch", setup: [{ tabTo: ".ui-switch" }, ...focused] },
      parts: [{ name: "Track", reference: offSwitch, replica: ".ui-switch", ignore: ["transition"] }],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: { url: `${docs}/tabs`, setup: [{ tabTo: `${review} [role=tab][data-state=active]` }, ...focused] },
      replica: { url: "/fixture/tabs", setup: [{ tabTo: ".ui-tabs-tab[data-active]" }, ...focused] },
      parts: [{ name: "Active", reference: `${review} [role=tab][data-state=active]`, replica: ".ui-tabs-tab[data-active]" }],
    },
    {
      slug: "tabs",
      state: "focus-pointer",
      reference: { url: `${docs}/tabs`, setup: [{ click: `${review} [role=tab] >> nth=1` }, away, ...focused] },
      replica: { url: "/fixture/tabs", setup: [{ click: ".ui-tabs-tab >> nth=1" }, away, ...focused] },
      parts: [{ name: "Active", reference: `${review} [role=tab] >> nth=1`, replica: ".ui-tabs-tab >> nth=1", ignore: ["width"] }],
    },
    {
      slug: "checkbox",
      state: "unchecked",
      reference: { url: `${docs}/checkbox` },
      replica: { url: "/fixture/checkbox" },
      parts: [{ name: "Box", reference: checkbox("unchecked"), replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "checked",
      reference: { url: `${docs}/checkbox` },
      replica: { url: "/fixture/checkbox?defaultChecked=true" },
      parts: [
        { name: "Box", reference: checkbox("checked"), replica: ".ui-checkbox" },
        { name: "Indicator", reference: `${checkbox("checked")} >> span`, replica: ".ui-checkbox-indicator" },
      ],
    },
    {
      slug: "radio-group",
      state: "items",
      reference: { url: `${docs}/radio-group` },
      replica: { url: "/fixture/radio-group" },
      parts: [
        { name: "Unchecked", reference: radio("unchecked"), replica: ".ui-radio-group-item:not([data-checked]) >> nth=0" },
        { name: "Checked", reference: radio("checked"), replica: ".ui-radio-group-item[data-checked] >> nth=0" },
        { name: "Dot", reference: `${radio("checked")} >> span > div`, replica: ".ui-radio-group-item[data-checked] >> nth=0 >> .ui-radio-group-indicator" },
      ],
    },
    {
      slug: "textarea",
      state: "rest",
      reference: { url: `${docs}/textarea` },
      replica: { url: "/fixture/textarea?size=small&placeholder=Add%20a%20note%20for%20your%20team" },
      parts: [{ name: "Textarea", reference: note, replica: ".ui-textarea", ignore: ["width", "height"] }],
    },
    {
      slug: "textarea",
      state: "hover",
      reference: { url: `${docs}/textarea` },
      replica: { url: "/fixture/textarea?size=small&placeholder=Add%20a%20note%20for%20your%20team" },
      force: ["hover"],
      parts: [{ name: "Textarea", reference: note, replica: ".ui-textarea", ignore: ["width", "height"] }],
    },
    {
      slug: "textarea",
      state: "focus-visible",
      reference: { url: `${docs}/textarea`, setup: [{ tabTo: note }, ...focused] },
      replica: { url: "/fixture/textarea?size=small&placeholder=Add%20a%20note%20for%20your%20team", setup: [{ tabTo: ".ui-textarea" }, ...focused] },
      parts: [{ name: "Textarea", reference: note, replica: ".ui-textarea", ignore: ["width", "height"] }],
    },
    {
      slug: "toggle-group",
      state: "rest",
      reference: { url: `${docs}/toggle-group` },
      replica: { url: "/components/toggle-group", setup: [regularGroup] },
      parts: [
        { name: "Group", reference: group, replica: `${stage} >> .ui-toggle-group-group`, ignore: ["width"] },
        { name: "Item", reference: `${group} >> button[data-state=off] >> nth=0`, replica: `${stage} >> .ui-toggle:not([data-pressed]) >> nth=0`, ignore: ["width"] },
      ],
    },
    {
      slug: "toggle-group",
      state: "item-focus-visible",
      reference: { url: `${docs}/toggle-group`, setup: [{ tabTo: `${group} >> button[data-state=on]` }, ...focused] },
      replica: { url: "/components/toggle-group", setup: [regularGroup, { tabTo: `${stage} >> .ui-toggle[data-pressed]` }, ...focused] },
      parts: [
        { name: "Item", reference: `${group} >> button[data-state=on]`, replica: `${stage} >> .ui-toggle[data-pressed]`, ignore: ["width", "background-color", "box-shadow"] },
      ],
    },
    {
      slug: "kbd",
      state: "rest",
      reference: { url: `${docs}/kbd` },
      replica: { url: "/fixture/kbd?children=Esc" },
      parts: [{ name: "Kbd", reference: `${preview} kbd:text-is("Esc") >> nth=0`, replica: ".ui-kbd" }],
    },
    {
      slug: "separator",
      state: "horizontal",
      reference: { url: `${docs}/separator` },
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Separator", reference: `${preview} [role=separator][data-orientation=horizontal] >> nth=0`, replica: ".ui-separator", ignore: ["width"] }],
    },
    {
      slug: "skeleton",
      state: "rect",
      reference: { url: `${docs}/skeleton`, setup: [freeze] },
      replica: { url: "/fixture/skeleton?variant=rect&width=120px&height=24px", setup: [freeze] },
      parts: [{ name: "Skeleton", reference: `${preview} .animate-pulse >> nth=0`, replica: ".ui-skeleton", ignore: ["width", "height"] }],
    },
    {
      slug: "progress",
      state: "small",
      reference: { url: `${docs}/progress-bar` },
      replica: { url: "/fixture/progress" },
      parts: [
        { name: "Track", reference: `${preview} [role=progressbar] >> nth=0`, replica: ".ui-progress-track", ignore: ["width"] },
        { name: "Indicator", reference: `${preview} [role=progressbar] >> nth=0 >> div`, replica: ".ui-progress-indicator", ignore: ["width"] },
      ],
    },
    {
      slug: "banner",
      state: "warning",
      reference: { url: `${docs}/banner` },
      replica: { url: "/fixture/banner?variant=warning&children=Shopify%20is%20not%20enabled" },
      parts: [
        { name: "Banner", reference: warning, replica: ".ui-banner", ignore: ["width", "height"] },
        { name: "Title", reference: `${warning} >> p`, replica: ".ui-banner-title", ignore: ["width", "height"] },
        { name: "Description", reference: `${warning} >> p + div`, replica: ".ui-banner-description", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "banner",
      state: "neutral",
      reference: { url: `${docs}/banner` },
      replica: { url: "/fixture/banner?variant=neutral&children=Migrated%20from%20Projects%20v1" },
      parts: [
        { name: "Banner", reference: neutral, replica: ".ui-banner", ignore: ["width", "height"] },
        { name: "Title", reference: `${neutral} >> p`, replica: ".ui-banner-title", ignore: ["width", "height"] },
        { name: "Description", reference: `${neutral} >> p + div`, replica: ".ui-banner-description", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: `${docs}/dropdown-menu`, setup: [{ click: menuTrigger }, { waitFor: "[role=menu]" }, ...focused] },
      replica: { url: "/fixture/menu", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, ...focused] },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup", ignore: ["height"] },
        { name: "Item", reference: "[role=menu] [role=menuitem] >> nth=1", replica: ".ui-menu-item >> nth=1" },
        { name: "Separator", reference: "[role=menu] [role=separator]", replica: ".ui-menu-separator >> nth=0" },
      ],
    },
    {
      slug: "menu",
      state: "item-highlighted",
      reference: { url: `${docs}/dropdown-menu`, setup: [{ click: menuTrigger }, { waitFor: "[role=menu]" }, { press: "ArrowDown" }, ...focused] },
      replica: { url: "/fixture/menu", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { press: "ArrowDown" }, ...focused] },
      parts: [{ name: "Item", reference: "[role=menu] [role=menuitem][data-highlighted]", replica: ".ui-menu-item[data-highlighted]", ignore: ["width"] }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: `${docs}/tooltip`, setup: [{ hover: `${preview} button >> nth=0` }, { waitFor: tooltip }, { wait: 500 }] },
      replica: { url: "/components/tooltip", setup: [{ hover: `${stage} >> .ui-button >> nth=0` }, { waitFor: ".ui-tooltip-popup" }, { wait: 500 }] },
      parts: [{ name: "Popup", reference: tooltip, replica: ".ui-tooltip-popup", ignore: ["width"] }],
    },
    {
      slug: "popover",
      state: "open",
      reference: { url: `${docs}/popover`, setup: [{ click: `${preview} button:has-text("Share report")` }, { waitFor: popover }, ...focused] },
      replica: { url: "/fixture/popover", setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, ...focused] },
      parts: [
        { name: "Popup", reference: popover, replica: ".ui-popover-popup", ignore: ["height"] },
        { name: "Title", reference: `${popover} > h4`, replica: ".ui-popover-title", ignore: ["width"] },
        { name: "Description", reference: `${popover} > p`, replica: ".ui-popover-description", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "preview-card",
      state: "open",
      reference: { url: `${docs}/hover-card`, setup: [{ hover: `${preview} a:has-text("wirecutter.com")` }, { waitFor: hoverCard }, { wait: 500 }] },
      replica: { url: "/fixture/preview-card", setup: [{ hover: "text=Jordan Lee" }, { waitFor: ".ui-preview-card-popup" }, { wait: 500 }] },
      parts: [{ name: "Popup", reference: hoverCard, replica: ".ui-preview-card-popup", ignore: ["height"] }],
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: `${docs}/dialog`, setup: [{ click: `${preview} button:has-text("New report")` }, { waitFor: "[role=dialog]" }, { wait: 600 }] },
      replica: { url: "/components/dialog", setup: [{ click: `${stage} >> .ui-button >> nth=0` }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "[role=dialog]", replica: ".ui-dialog-popup", ignore: ["height"] },
        { name: "Title", reference: "[role=dialog] h2", replica: ".ui-dialog-title", ignore: ["width"] },
      ],
    },
    {
      slug: "alert-dialog",
      state: "open",
      reference: { url: `${docs}/confirm-dialog`, setup: [{ click: `${preview} button:has-text("Publish report")` }, { waitFor: "[role=dialog]" }, { wait: 600 }] },
      replica: { url: "/fixture/alert-dialog", setup: [{ click: "text=Delete project" }, { waitFor: ".ui-alert-dialog-popup" }, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "[role=dialog]", replica: ".ui-alert-dialog-popup", ignore: ["height"] },
        { name: "Title", reference: "[role=dialog] h2", replica: ".ui-alert-dialog-title", ignore: ["width"] },
        { name: "Description", reference: "[role=dialog] h2 >> xpath=../following-sibling::div[1]", replica: ".ui-alert-dialog-description", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: `${docs}/table` },
      replica: { url: "/components/table" },
      parts: [
        { name: "Head", reference: `${preview} th >> nth=0`, replica: `${stage} >> .ui-table-head >> nth=0`, ignore: ["width"] },
        { name: "Row", reference: `${preview} tbody tr >> nth=0`, replica: `${stage} >> .ui-table-body .ui-table-row >> nth=0`, ignore: ["width"] },
        { name: "Cell", reference: `${preview} td >> nth=0`, replica: `${stage} >> .ui-table-cell >> nth=0`, ignore: ["width"] },
      ],
    },
    {
      slug: "toolbar",
      state: "rest",
      reference: { url: `${docs}/toolbar` },
      replica: { url: "/fixture/toolbar" },
      parts: [
        { name: "Toolbar", reference: `${preview} [role=toolbar] >> nth=0`, replica: ".ui-toolbar", ignore: ["width"] },
        { name: "Button", reference: `${preview} [role=toolbar] >> nth=0 >> button[aria-pressed=false] >> nth=0`, replica: ".ui-toolbar-button >> nth=0", ignore: ["width", "padding-left", "padding-right"] },
        { name: "Separator", reference: `${preview} [role=toolbar] >> nth=0 >> [role=separator]`, replica: ".ui-toolbar-separator >> nth=0" },
      ],
    },
    {
      slug: "toolbar",
      state: "button-focus-visible",
      reference: { url: `${docs}/toolbar`, setup: [{ tabTo: `${preview} [role=toolbar] >> nth=0 >> button >> nth=0` }, ...focused] },
      replica: { url: "/fixture/toolbar", setup: [{ tabTo: ".ui-toolbar-button >> nth=0" }, ...focused] },
      parts: [{ name: "Button", reference: `${preview} [role=toolbar] >> nth=0 >> button >> nth=0`, replica: ".ui-toolbar-button >> nth=0", ignore: ["width", "padding-left", "padding-right", "background-color"] }],
    },
    {
      slug: "empty",
      state: "rest",
      reference: { url: `${docs}/empty-state` },
      replica: { url: "/fixture/empty" },
      parts: [
        { name: "Empty", reference: empty, replica: ".ui-empty", ignore: ["width", "height"] },
        { name: "Title", reference: `${empty} >> p >> nth=0`, replica: ".ui-empty-title", ignore: ["width"] },
        { name: "Description", reference: `${empty} >> p >> nth=1`, replica: ".ui-empty-description", ignore: ["width", "height"] },
      ],
    },
    {
      slug: "button-group",
      state: "rest",
      reference: { url: `${docs}/split-button` },
      replica: { url: "/components/button-group" },
      parts: [{ name: "Group", reference: `${preview} div.flex.rounded-8.shadow-low >> nth=0`, replica: `${stage} >> .ui-button-group`, ignore: ["width"] }],
    },
    {
      slug: "tag",
      state: "green",
      reference: { url: `${docs}/pill-tag` },
      replica: { url: "/fixture/tag?variant=green&children=Enabled" },
      parts: [
        { name: "Tag", reference: enabled, replica: ".ui-tag", ignore: text },
        { name: "Label", reference: enabled, replica: ".ui-tag-label", ignore: box },
      ],
    },
  ],
} satisfies StyleTargets;
