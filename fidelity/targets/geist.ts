import type { Step, StyleTargets } from "../lib/types.ts";

const geist = "https://vercel.com/geist";
const primary = ":nth-match(section:has(#sizes) [data-geist-button], 2)";
const types = "section:has(#all-types-and-sizes-in-comparison) [data-geist-button]";
const secondary = `:nth-match(${types}, 9)`;
const tertiary = `:nth-match(${types}, 10)`;
const gutter = ["padding-left", "padding-right"];
const input = 'section:has(#default) input[data-geist-input][placeholder="Default"]';
const frame = 'section:has(#default) [data-geist-input-wrapper]:has(input[placeholder="Default"])';
const off = 'section:has(#default) label[aria-label="Enable Firewall"]:has(input:not(:checked)) > span';
const on = 'section:has(#default) label[aria-label="Enable Firewall"]:has(input:checked) > span';
const tabs = "section:has(#default) [data-geist-tabs]";
const hover = (selector: string): Step[] => [{ hover: selector }, { wait: 400 }];
const badge = (text: string) => `section:has(#variants) div:has(> span:text-is("${text}"))`;
const focus = (selector: string): Step[] => [{ tabTo: selector }, { wait: 400 }];
const disabled = ":nth-match(section:has(#disabled) [data-geist-button], 1)";
const enable = 'section:has(#default) label[aria-label="Enable Firewall"]';
const checkbox = "section:has(#default) input[type=checkbox]";
const box = `${checkbox} + span`;
const checkboxLabel = "section:has(#default) label[for^=checkbox]";
const radio = "section:has(#default) [data-geist-radio-item]";
const radioOn = `${radio} input:checked + span`;
const radioOff = `:nth-match(${radio} input:not(:checked) + span, 1)`;
const textarea = "section:has(#default) textarea";
const textareaFrame = "section:has(#default) [data-geist-textarea-wrapper]";
const select = ":nth-match(section:has(#sizes) select, 2)";
const chevron = ":nth-match(section:has(#sizes) select + span, 2)";
const chevronPart = { name: "Chevron", reference: chevron, replica: ".ui-select-trigger::after", ignore: ["color", "background-color", "transition", "transform", "translate"] };
const slider = "section:has(#default) [data-slot=slider]";
const segmented = "section:has(#default) div:has(> label > input[name=default])";
const segmentOn = "section:has(#default) label:has(input[name=default]:checked) > div";
const segmentOff = ":nth-match(section:has(#default) label:has(input[name=default]:not(:checked)) > div, 1)";
const segment = [...gutter, "transition"];
const group = ".ui-toggle-group-group >> nth=0";
const pressed = `${group} >> .ui-toggle[data-pressed]`;
const unpressed = `${group} >> .ui-toggle:not([data-pressed]) >> nth=0`;
const menuButton = "section:has(#default) [data-geist-menu-button]";
const menu = "[data-geist-menu]";
const combobox = "section:has(#uncontrolled) input";
const list = "[data-geist-combobox-list]";
const collapse = "section:has(#small) [data-slot=collapse-trigger]";
const openMenu: Step[] = [{ click: menuButton }, { waitFor: menu }, { wait: 500 }, { mouse: [4, 4] }];
const openCombobox: Step[] = [{ click: combobox }, { waitFor: list }, { wait: 500 }, { mouse: [4, 4] }];
const replicaMenu: Step[] = [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 500 }, { mouse: [4, 4] }];
const replicaCombobox: Step[] = [{ click: ".ui-combobox-trigger" }, { waitFor: ".ui-combobox-popup" }, { wait: 500 }, { mouse: [4, 4] }];
const inherited = ["color", "font-size", "font-weight", "line-height"];
const radii = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];
const textareaWrapper = ["height", "min-height", "background-color", "padding-top", "padding-right", "padding-bottom", "padding-left", ...inherited];

export default {
  style: "geist",
  source: "Geist on vercel.com/geist",
  platform: "web",
  login: "https://vercel.com/login",
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "default",
      reference: { url: `${geist}/button` },
      replica: { url: "/fixture/button?variant=default&size=medium&children=Upload" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "default-hover",
      reference: { url: `${geist}/button`, setup: hover(primary) },
      replica: { url: "/fixture/button?variant=default&size=medium&children=Upload", setup: hover(".ui-button") },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: `${geist}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=medium&children=Upload" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: `${geist}/button`, setup: hover(secondary) },
      replica: { url: "/fixture/button?variant=secondary&size=medium&children=Upload", setup: hover(".ui-button") },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "tertiary-hover",
      reference: { url: `${geist}/button`, setup: hover(tertiary) },
      replica: { url: "/fixture/button?variant=tertiary&size=medium&children=Upload", setup: hover(".ui-button") },
      parts: [{ name: "Button", reference: tertiary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${geist}/input` },
      replica: { url: "/fixture/input?size=medium&placeholder=Default" },
      parts: [
        { name: "Input", reference: input, replica: ".ui-input", ignore: ["box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "transition"] },
        { name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-left", "padding-right", "background-color", "color"] },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: `${geist}/toggle` },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: off, replica: ".ui-switch" },
        { name: "Thumb", reference: `${off} > div`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: `${geist}/toggle` },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: on, replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: `${on} > div`, replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${geist}/tabs` },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: `${tabs} [role=tab][aria-selected=true]`, replica: ".ui-tabs-tab[data-active]" },
        { name: "Tab", reference: `${tabs} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      state: "blue-subtle",
      reference: { url: `${geist}/badge` },
      replica: { url: "/fixture/badge?variant=blue-subtle&children=blue-subtle" },
      parts: [{ name: "Badge", reference: badge("blue-subtle"), replica: ".ui-badge" }],
    },
    {
      slug: "button",
      state: "default-focus-visible",
      reference: { url: `${geist}/button`, setup: focus(primary) },
      replica: { url: "/fixture/button?variant=default&size=medium&children=Upload", setup: focus(".ui-button") },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "secondary-focus-visible",
      reference: { url: `${geist}/button`, setup: focus(secondary) },
      replica: { url: "/fixture/button?variant=secondary&size=medium&children=Upload", setup: focus(".ui-button") },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "tertiary",
      reference: { url: `${geist}/button` },
      replica: { url: "/fixture/button?variant=tertiary&size=medium&children=Upload" },
      parts: [{ name: "Button", reference: tertiary, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "button",
      state: "disabled",
      reference: { url: `${geist}/button` },
      replica: { url: "/fixture/button?variant=default&size=small&disabled=true&children=Upload" },
      parts: [{ name: "Button", reference: disabled, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "input",
      state: "hover",
      reference: { url: `${geist}/input`, setup: hover(frame) },
      replica: { url: "/fixture/input?size=medium&placeholder=Default", setup: hover(".ui-input") },
      parts: [{ name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-left", "padding-right", "background-color", "color"] }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: `${geist}/input`, setup: focus(input) },
      replica: { url: "/fixture/input?size=medium&placeholder=Default", setup: focus(".ui-input") },
      parts: [{ name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-left", "padding-right", "background-color", "color"] }],
    },
    {
      slug: "textarea",
      state: "rest",
      reference: { url: `${geist}/textarea` },
      replica: { url: "/fixture/textarea?placeholder=Default" },
      parts: [
        { name: "Frame", reference: textareaFrame, replica: ".ui-textarea", ignore: textareaWrapper },
        { name: "Text", reference: textarea, replica: ".ui-textarea", ignore: ["height", "box-shadow", "transition", ...radii] },
      ],
    },
    {
      slug: "textarea",
      state: "hover",
      reference: { url: `${geist}/textarea`, setup: hover(textareaFrame) },
      replica: { url: "/fixture/textarea?placeholder=Default", setup: hover(".ui-textarea") },
      parts: [{ name: "Frame", reference: textareaFrame, replica: ".ui-textarea", ignore: textareaWrapper }],
    },
    {
      slug: "textarea",
      state: "focus-visible",
      reference: { url: `${geist}/textarea`, setup: focus(textarea) },
      replica: { url: "/fixture/textarea?placeholder=Default", setup: focus(".ui-textarea") },
      parts: [{ name: "Frame", reference: textareaFrame, replica: ".ui-textarea", ignore: textareaWrapper }],
    },
    {
      slug: "select",
      state: "rest",
      reference: { url: `${geist}/select` },
      replica: { url: "/fixture/select" },
      parts: [{ name: "Trigger", reference: select, replica: ".ui-select-trigger" }, chevronPart],
    },
    {
      slug: "select",
      state: "hover",
      reference: { url: `${geist}/select`, setup: hover(select) },
      replica: { url: "/fixture/select", setup: hover(".ui-select-trigger") },
      parts: [{ name: "Trigger", reference: select, replica: ".ui-select-trigger" }, chevronPart],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: { url: `${geist}/select`, setup: focus(select) },
      replica: { url: "/fixture/select", setup: focus(".ui-select-trigger") },
      parts: [{ name: "Trigger", reference: select, replica: ".ui-select-trigger" }, chevronPart],
    },
    {
      slug: "checkbox",
      state: "unchecked",
      reference: { url: `${geist}/checkbox` },
      replica: { url: "/fixture/checkbox" },
      parts: [{ name: "Box", reference: box, replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "checkbox",
      state: "hover",
      reference: { url: `${geist}/checkbox`, setup: hover(checkboxLabel) },
      replica: { url: "/fixture/checkbox", setup: hover(".ui-checkbox") },
      parts: [{ name: "Box", reference: box, replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "checkbox",
      state: "checked",
      reference: { url: `${geist}/checkbox`, setup: [{ click: checkboxLabel }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: "/fixture/checkbox?defaultChecked=true" },
      parts: [{ name: "Box", reference: box, replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "checkbox",
      state: "focus-visible",
      reference: { url: `${geist}/checkbox`, setup: focus(checkbox) },
      replica: { url: "/fixture/checkbox", setup: focus(".ui-checkbox") },
      parts: [{ name: "Box", reference: box, replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "checkbox",
      state: "focus-pointer",
      reference: { url: `${geist}/checkbox`, setup: [{ click: checkboxLabel }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: "/fixture/checkbox", setup: [{ click: ".ui-checkbox" }, { mouse: [4, 4] }, { wait: 400 }] },
      parts: [{ name: "Box", reference: box, replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "radio-group",
      state: "rest",
      reference: { url: `${geist}/radio` },
      replica: { url: "/fixture/radio-group" },
      parts: [
        { name: "Checked", reference: radioOn, replica: ".ui-radio-group-item[data-checked]", ignore: inherited },
        { name: "Unchecked", reference: radioOff, replica: ".ui-radio-group-item:not([data-checked])", ignore: inherited },
        { name: "Dot", reference: `${radioOn}::after`, replica: ".ui-radio-group-item[data-checked] .ui-radio-group-indicator", ignore: inherited },
      ],
    },
    {
      slug: "radio-group",
      state: "hover",
      reference: { url: `${geist}/radio`, setup: hover(`:nth-match(${radio}:has(input:not(:checked)), 1)`) },
      replica: { url: "/fixture/radio-group", setup: hover(".ui-radio-group-item:not([data-checked])") },
      parts: [
        { name: "Unchecked", reference: radioOff, replica: ".ui-radio-group-item:not([data-checked])", ignore: inherited },
        { name: "Dot", reference: `${radioOn}::after`, replica: ".ui-radio-group-item[data-checked] .ui-radio-group-indicator", ignore: inherited },
      ],
    },
    {
      slug: "radio-group",
      state: "focus-visible",
      reference: { url: `${geist}/radio`, setup: focus(`${radio} input:checked`) },
      replica: { url: "/fixture/radio-group", setup: focus(".ui-radio-group-item[data-checked]") },
      parts: [
        { name: "Checked", reference: radioOn, replica: ".ui-radio-group-item[data-checked]", ignore: inherited },
        { name: "Dot", reference: `${radioOn}::after`, replica: ".ui-radio-group-item[data-checked] .ui-radio-group-indicator", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: { url: `${geist}/toggle`, setup: focus(`${enable} input`) },
      replica: { url: "/fixture/switch", setup: focus(".ui-switch") },
      parts: [{ name: "Track", reference: off, replica: ".ui-switch" }],
    },
    {
      slug: "switch",
      state: "focus-pointer",
      reference: { url: `${geist}/toggle`, setup: [{ click: enable }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: "/fixture/switch", setup: [{ click: ".ui-switch" }, { mouse: [4, 4] }, { wait: 400 }] },
      parts: [{ name: "Track", reference: on, replica: ".ui-switch[data-checked]" }],
    },
    {
      slug: "slider",
      state: "rest",
      reference: { url: `${geist}/slider` },
      replica: { url: "/fixture/slider" },
      parts: [
        { name: "Track", reference: `${slider} [data-slot=slider-track]`, replica: ".ui-slider-track" },
        { name: "Indicator", reference: `${slider} [data-slot=slider-indicator]`, replica: ".ui-slider-indicator" },
        { name: "Thumb", reference: `${slider} [data-slot=slider-thumb]`, replica: ".ui-slider-thumb" },
      ],
    },
    {
      slug: "slider",
      state: "focus-visible",
      reference: { url: `${geist}/slider`, setup: focus(`${slider} [data-slot=slider-thumb] input`) },
      replica: { url: "/fixture/slider", setup: focus(".ui-slider-thumb input") },
      parts: [{ name: "Thumb", reference: `${slider} [data-slot=slider-thumb]`, replica: ".ui-slider-thumb" }],
    },
    {
      slug: "tabs",
      state: "hover",
      reference: { url: `${geist}/tabs`, setup: hover(`${tabs} [role=tab][aria-selected=false]`) },
      replica: { url: "/fixture/tabs", setup: hover(".ui-tabs-tab:not([data-active])") },
      parts: [{ name: "Tab", reference: `${tabs} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-active])" }],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: { url: `${geist}/tabs`, setup: focus(`${tabs} [role=tab][aria-selected=true]`) },
      replica: { url: "/fixture/tabs", setup: focus(".ui-tabs-tab[data-active]") },
      parts: [{ name: "Active", reference: `${tabs} [role=tab][aria-selected=true]`, replica: ".ui-tabs-tab[data-active]" }],
    },
    {
      slug: "toggle-group",
      state: "rest",
      reference: { url: `${geist}/switch` },
      parts: [
        { name: "Group", reference: segmented, replica: group },
        { name: "Pressed", reference: segmentOn, replica: pressed, ignore: segment },
        { name: "Item", reference: segmentOff, replica: unpressed, ignore: segment },
      ],
    },
    {
      slug: "toggle-group",
      state: "hover",
      reference: { url: `${geist}/switch`, setup: hover(segmentOff) },
      replica: { setup: hover(unpressed) },
      parts: [{ name: "Item", reference: segmentOff, replica: unpressed, ignore: segment }],
    },
    {
      slug: "toggle-group",
      state: "focus-visible",
      reference: { url: `${geist}/switch`, setup: focus("section:has(#default) input[name=default]:checked") },
      replica: { setup: focus(pressed) },
      parts: [{ name: "Pressed", reference: segmentOn, replica: pressed, ignore: segment }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: `${geist}/menu`, setup: openMenu },
      replica: { url: "/fixture/menu", setup: replicaMenu },
      parts: [
        { name: "Popup", reference: menu, replica: ".ui-menu-popup", ignore: ["height"] },
        { name: "Item", reference: `:nth-match(${menu} [data-geist-menu-item]:not([data-selected]), 2)`, replica: ".ui-menu-item:not([data-highlighted]) >> nth=1" },
      ],
    },
    {
      slug: "menu",
      state: "highlighted",
      reference: { url: `${geist}/menu`, setup: [...openMenu, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/menu", setup: [...replicaMenu, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: `${menu} [data-geist-menu-item][data-selected]`, replica: ".ui-menu-item[data-highlighted]" }],
    },
    {
      slug: "menu",
      state: "trigger-focus-visible",
      reference: { url: `${geist}/menu`, setup: focus(menuButton) },
      replica: { url: "/fixture/button?variant=default&size=medium&children=Open%20Menu", setup: focus(".ui-button") },
      parts: [{ name: "Trigger", reference: menuButton, replica: ".ui-button", ignore: gutter }],
    },
    {
      slug: "combobox",
      state: "open",
      reference: { url: `${geist}/combobox`, setup: openCombobox },
      replica: { url: "/fixture/combobox", setup: replicaCombobox },
      parts: [
        { name: "Popup", reference: `${list} >> xpath=..`, replica: ".ui-combobox-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "List", reference: `${list} >> xpath=..`, replica: ".ui-combobox-list", ignore: ["height", "background-color", "box-shadow", ...radii] },
        { name: "Item", reference: `${list} [role=option][aria-selected=false]`, replica: ".ui-combobox-item:not([data-highlighted])" },
      ],
    },
    {
      slug: "combobox",
      state: "highlighted",
      reference: { url: `${geist}/combobox`, setup: [...openCombobox, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/combobox", setup: [...replicaCombobox, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: `${list} [role=option][aria-selected=true]`, replica: ".ui-combobox-item[data-highlighted]" }],
    },
    {
      slug: "accordion",
      state: "rest",
      reference: { url: `${geist}/collapse` },
      replica: { url: "/fixture/accordion" },
      parts: [{ name: "Trigger", reference: collapse, replica: ".ui-accordion-trigger >> nth=1" }],
    },
    {
      slug: "accordion",
      state: "focus-visible",
      reference: { url: `${geist}/collapse`, setup: focus(collapse) },
      replica: { url: "/fixture/accordion", setup: focus(".ui-accordion-trigger >> nth=1") },
      parts: [{ name: "Trigger", reference: collapse, replica: ".ui-accordion-trigger >> nth=1" }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: `${geist}/tooltip`, setup: [{ hover: "section:has(#default) [data-testid='legacy/tooltip-trigger']" }, { waitFor: "[role=tooltip]" }, { wait: 600 }] },
      replica: { setup: [{ hover: '.ui-button:has-text("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "[role=tooltip]", replica: ".ui-tooltip-popup", ignore: ["height", "padding-right", "transform", "translate"] },
        { name: "Arrow", reference: "[role=tooltip] > div", replica: ".ui-tooltip-popup::before", ignore: ["background-color", "transform", "translate", "rotate"] },
      ],
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: `${geist}/modal`, setup: [{ click: "section:has(#default) [data-geist-button]" }, { waitFor: "[data-geist-modal]" }, { wait: 800 }] },
      replica: { setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 800 }] },
      parts: [{ name: "Popup", reference: "[data-geist-modal]", replica: ".ui-dialog-popup", ignore: ["height", ...inherited] }],
    },
    {
      slug: "drawer",
      state: "open",
      reference: { url: `${geist}/sheet`, setup: [{ click: "section:has(#default) [data-slot=sheet-trigger]" }, { waitFor: "[data-slot=sheet-content]" }, { wait: 800 }] },
      replica: { setup: [{ click: "text=File details" }, { waitFor: ".ui-drawer-popup" }, { wait: 800 }] },
      parts: [
        { name: "Popup", reference: "[data-slot=sheet-content]", replica: ".ui-drawer-popup", ignore: ["height", "transition", ...inherited] },
        { name: "Backdrop", reference: "[data-slot=sheet-overlay]", replica: ".ui-drawer-backdrop", ignore: ["height"] },
        { name: "Title", reference: "[data-slot=sheet-title]", replica: ".ui-drawer-title" },
      ],
    },
    {
      slug: "toast",
      state: "open",
      reference: { url: `${geist}/toast`, setup: [{ click: "section:has(#default) [data-geist-button]" }, { waitFor: "[data-geist-toast]" }, { wait: 800 }] },
      replica: { setup: [{ click: "text=Save changes" }, { waitFor: ".ui-toast" }, { wait: 800 }] },
      parts: [{ name: "Toast", reference: "[data-geist-toast]", replica: ".ui-toast", compareWidth: true, ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] }],
    },
    {
      slug: "kbd",
      state: "rest",
      reference: { url: `${geist}/keyboard-input` },
      replica: { url: "/fixture/kbd?children=%E2%8C%98" },
      parts: [{ name: "Kbd", reference: "section:has(#modifiers) kbd >> nth=0", replica: ".ui-kbd" }],
    },
    {
      slug: "kbd",
      state: "small",
      reference: { url: `${geist}/keyboard-input` },
      replica: { url: "/fixture/kbd?size=small&children=%2F" },
      parts: [{ name: "Kbd", reference: "section:has(#small) kbd >> nth=0", replica: ".ui-kbd" }],
    },
    {
      slug: "avatar",
      state: "medium",
      reference: { url: `${geist}/avatar` },
      parts: [{ name: "Avatar", reference: "[data-geist-avatar] >> nth=0", replica: ".ui-avatar[data-size=medium] >> nth=0", compareWidth: true, ignore: inherited }],
    },
    {
      slug: "skeleton",
      state: "rest",
      reference: { url: `${geist}/skeleton` },
      replica: { url: "/fixture/skeleton?width=160px" },
      parts: [{ name: "Skeleton", reference: "[data-geist-skeleton] >> nth=0", replica: ".ui-skeleton", ignore: ["transform"] }],
    },
    {
      slug: "progress",
      state: "rest",
      reference: { url: `${geist}/progress` },
      replica: { url: "/fixture/progress" },
      parts: [{ name: "Track", reference: "section:has(#default) progress", replica: ".ui-progress-track", ignore: inherited }],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: `${geist}/table` },
      replica: { url: "/fixture/table" },
      parts: [
        { name: "Head", reference: "section:has(#basic-table) th >> nth=0", replica: ".ui-table-head >> nth=0" },
        { name: "Cell", reference: "section:has(#basic-table) td >> nth=0", replica: ".ui-table-cell >> nth=0" },
      ],
    },
    {
      slug: "empty",
      state: "rest",
      reference: { url: `${geist}/empty-state` },
      parts: [
        { name: "Frame", reference: "section:has(#blank-slate) .w-full.p-6 > div", replica: ".ui-empty", ignore: ["height"] },
        { name: "Icon", reference: "section:has(#blank-slate) div[aria-hidden=true]", replica: ".ui-empty-icon", ignore: inherited },
        { name: "Title", reference: 'section:has(#blank-slate) div:text-is("Title")', replica: ".ui-empty-title" },
      ],
    },
  ],
} satisfies StyleTargets;
