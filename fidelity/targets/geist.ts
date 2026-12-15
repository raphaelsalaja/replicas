import type { Step, StyleTargets } from "../lib/types.ts";

const geist = "https://vercel.com/geist";
const specimen = (slug: string, name: string) => `/fixture/${slug}?specimen=${name}`;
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
const chevronPart = { name: "Chevron", reference: chevron, replica: ".ui-select-trigger::after", ignore: ["background-color", "transition"] };
const selectPart = { name: "Trigger", reference: select, replica: ".ui-select-trigger", frame: { reference: ":nth-match(section:has(#sizes) div:has(> select), 2)" } };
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
const replicaCombobox: Step[] = [{ click: ".ui-combobox-input" }, { waitFor: ".ui-combobox-popup" }, { wait: 500 }, { mouse: [4, 4] }];
const inherited = ["color", "font-size", "font-weight", "line-height"];
const radii = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];
const textareaWrapper = ["height", "min-height", "background-color", "padding-top", "padding-right", "padding-bottom", "padding-left", ...inherited];
const rightClick = (selector: string): Step[] => [
  {
    evaluate: `(() => { const t = document.querySelector(${JSON.stringify(selector)}); const r = t.getBoundingClientRect(); t.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: r.x + 10, clientY: r.y + 10, button: 2 })); })()`,
  },
  { waitFor: "[role=menu]" },
  { wait: 500 },
];
const footerLink = 'section:has(#informational) a:has-text("Learn more")';
const fieldset = "section:has(#default) [data-geist-fieldset]";
const split = "section:has(#default) div:has(> [data-geist-menu-button]) >> nth=0";
const search = "section:has(#default) [data-geist-input-wrapper]";
const searchInput = `${search} input`;
const treeFolder = "section:has(#default) li[title=app] > button";
const replicaFolder = ".ui-file-tree-folder-trigger:not([data-open])";
const openAutocomplete: Step[] = [{ click: ".ui-autocomplete-input" }, { press: "ArrowDown" }, { waitFor: ".ui-autocomplete-popup" }, { wait: 500 }, { mouse: [4, 4] }];
const cmdk = "[cmdk-dialog]";
const openCmdk: Step[] = [{ click: "section:has(#default) [data-geist-button]" }, { waitFor: cmdk }, { wait: 800 }];
const openPalette: Step[] = [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette" }, { wait: 800 }];
const products = 'nav[aria-label="Main navigation"] button[data-nav-id=products]';
const workspace = ".ui-navigation-menu-trigger >> nth=0";
const crumb = "section:has(#active) nav[aria-label=Breadcrumb] li >> nth=0";
const contextTop = 'section:has(#default) div:has(> span:text-is("Top"))';
const contextCard = "[class*=context-card-tip-stroke]";
const tableRow = "section:has(#interactive-table) tbody[data-slot=table-body] tr >> nth=0";
const dataRow = ".ui-data-table .ui-table-body .ui-table-row >> nth=0";
const v0 = "https://v0.app/";
const v0Form = "form[data-prompt-form]";
const v0Editor = "[id^=prompt-composer]";
const v0Pill = 'button:text-is("Contact Form")';
const v0Model = 'button[aria-label^="Select model"]';
const openModel: Step[] = [{ click: v0Model }, { waitFor: "[role=menu]" }, { wait: 500 }, { mouse: [4, 4] }];
const replicaModel: Step[] = [{ click: ".ui-model-selector-trigger >> nth=0" }, { waitFor: ".ui-model-selector-popup" }, { wait: 500 }, { mouse: [4, 4] }];
const navParts = [
  { name: "Trigger", reference: `${products} > span >> nth=0`, replica: workspace },
  { name: "Chevron", reference: `${products} span[aria-hidden]`, replica: `${workspace}::after`, compareWidth: true, ignore: ["background-color"] },
];

export default {
  style: "geist",
  source: "Geist on vercel.com/geist",
  platform: "web",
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
        { name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-left", "padding-right", "background-color"] },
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
        { name: "Active", reference: `${tabs} [role=tab][aria-selected=true]`, replica: ".ui-tabs-tab[data-selected]" },
        { name: "Tab", reference: `${tabs} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-selected])" },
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
      parts: [{ name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-left", "padding-right", "background-color"] }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: `${geist}/input`, setup: focus(input) },
      replica: { url: "/fixture/input?size=medium&placeholder=Default", setup: focus(".ui-input") },
      parts: [{ name: "Frame", reference: frame, replica: ".ui-input", ignore: ["padding-left", "padding-right", "background-color"] }],
    },
    {
      slug: "textarea",
      state: "rest",
      reference: { url: `${geist}/textarea` },
      replica: { url: "/fixture/textarea?placeholder=Default" },
      parts: [
        { name: "Frame", reference: textareaFrame, replica: ".ui-textarea", ignore: textareaWrapper },
        { name: "Text", reference: textarea, replica: ".ui-textarea", ignore: ["box-shadow", "transition", ...radii] },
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
      replica: { url: specimen("select", "Select") },
      parts: [selectPart, chevronPart],
    },
    {
      slug: "select",
      state: "hover",
      reference: { url: `${geist}/select`, setup: hover(select) },
      replica: { url: specimen("select", "Select"), setup: hover(".ui-select-trigger") },
      parts: [selectPart, chevronPart],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: { url: `${geist}/select`, setup: focus(select) },
      replica: { url: specimen("select", "Select"), setup: focus(".ui-select-trigger") },
      parts: [selectPart, chevronPart],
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
      replica: { url: specimen("slider", "Slider") },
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
      replica: { url: specimen("slider", "Slider"), setup: focus(".ui-slider-thumb input") },
      parts: [{ name: "Thumb", reference: `${slider} [data-slot=slider-thumb]`, replica: ".ui-slider-thumb" }],
    },
    {
      slug: "tabs",
      state: "hover",
      reference: { url: `${geist}/tabs`, setup: hover(`${tabs} [role=tab][aria-selected=false]`) },
      replica: { url: "/fixture/tabs", setup: hover(".ui-tabs-tab:not([data-selected])") },
      parts: [{ name: "Tab", reference: `${tabs} [role=tab][aria-selected=false]`, replica: ".ui-tabs-tab:not([data-selected])" }],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: { url: `${geist}/tabs`, setup: focus(`${tabs} [role=tab][aria-selected=true]`) },
      replica: { url: "/fixture/tabs", setup: focus(".ui-tabs-tab[data-selected]") },
      parts: [{ name: "Active", reference: `${tabs} [role=tab][aria-selected=true]`, replica: ".ui-tabs-tab[data-selected]" }],
    },
    {
      slug: "toggle-group",
      state: "rest",
      reference: { url: `${geist}/switch` },
      replica: { url: specimen("toggle-group", "ToggleGroup") },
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
      replica: { url: specimen("toggle-group", "ToggleGroup"), setup: hover(unpressed) },
      parts: [{ name: "Item", reference: segmentOff, replica: unpressed, ignore: segment }],
    },
    {
      slug: "toggle-group",
      state: "focus-visible",
      reference: { url: `${geist}/switch`, setup: focus("section:has(#default) input[name=default]:checked") },
      replica: { url: specimen("toggle-group", "ToggleGroup"), setup: focus(pressed) },
      parts: [{ name: "Pressed", reference: segmentOn, replica: pressed, ignore: segment }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: `${geist}/menu`, setup: openMenu },
      replica: { url: specimen("menu", "Menu"), setup: replicaMenu },
      parts: [
        { name: "Popup", reference: menu, replica: ".ui-menu-popup" },
        { name: "Item", reference: `:nth-match(${menu} [data-geist-menu-item]:not([data-selected]), 2)`, replica: ".ui-menu-item:not([data-highlighted]) >> nth=1" },
      ],
    },
    {
      slug: "menu",
      state: "highlighted",
      reference: { url: `${geist}/menu`, setup: [...openMenu, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: specimen("menu", "Menu"), setup: [...replicaMenu, { press: "ArrowDown" }, { wait: 300 }] },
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
      replica: { url: specimen("combobox", "Combobox"), setup: replicaCombobox },
      parts: [
        { name: "Popup", reference: `${list} >> xpath=..`, replica: ".ui-combobox-popup", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "List", reference: `${list} >> xpath=..`, replica: ".ui-combobox-list", ignore: ["background-color", "box-shadow", ...radii] },
        { name: "Item", reference: `${list} [role=option][aria-selected=false]`, replica: ".ui-combobox-item:not([data-highlighted])" },
      ],
    },
    {
      slug: "combobox",
      state: "highlighted",
      reference: { url: `${geist}/combobox`, setup: [...openCombobox, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: specimen("combobox", "Combobox"), setup: [...replicaCombobox, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: `${list} [role=option][aria-selected=true]`, replica: ".ui-combobox-item[data-highlighted]" }],
    },
    {
      slug: "accordion",
      state: "rest",
      reference: { url: `${geist}/collapse` },
      replica: { url: specimen("accordion", "Accordion") },
      parts: [
        { name: "Trigger", reference: collapse, replica: ".ui-accordion-trigger >> nth=0" },
        { name: "Group", reference: "section:has(#small) div:has(> h3 > [data-slot=collapse-trigger])", replica: ".ui-accordion" },
      ],
    },
    {
      slug: "accordion",
      state: "focus-visible",
      reference: { url: `${geist}/collapse`, setup: focus(collapse) },
      replica: { url: specimen("accordion", "Accordion"), setup: focus(".ui-accordion-trigger >> nth=0") },
      parts: [{ name: "Trigger", reference: collapse, replica: ".ui-accordion-trigger >> nth=0" }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: `${geist}/tooltip`, setup: [{ hover: "section:has(#default) [data-testid='legacy/tooltip-trigger']" }, { waitFor: "[role=tooltip]" }, { wait: 600 }] },
      replica: { url: specimen("tooltip", "Tooltip"), setup: [{ hover: '.ui-button:has-text("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "[role=tooltip]", replica: ".ui-tooltip-popup", ignore: ["transform"] },
        { name: "Arrow", reference: "[role=tooltip] > div", replica: ".ui-tooltip-popup::before", ignore: ["background-color"] },
      ],
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: `${geist}/modal`, setup: [{ click: "section:has(#default) [data-geist-button]" }, { waitFor: "[data-geist-modal]" }, { wait: 800 }] },
      replica: { url: specimen("dialog", "Dialog"), setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 800 }] },
      parts: [{ name: "Popup", reference: "[data-geist-modal]", replica: ".ui-dialog-popup", ignore: [...inherited] }],
    },
    {
      slug: "drawer",
      state: "open",
      reference: { url: `${geist}/sheet`, setup: [{ click: "section:has(#default) [data-slot=sheet-trigger]" }, { waitFor: "[data-slot=sheet-content]" }, { wait: 800 }] },
      replica: { url: specimen("drawer", "Drawer"), setup: [{ click: "text=File details" }, { waitFor: ".ui-drawer-popup" }, { wait: 800 }] },
      parts: [
        { name: "Popup", reference: "[data-slot=sheet-content]", replica: ".ui-drawer-popup", ignore: ["transition", ...inherited] },
        { name: "Backdrop", reference: "[data-slot=sheet-overlay]", replica: ".ui-drawer-backdrop" },
        { name: "Title", reference: "[data-slot=sheet-title]", replica: ".ui-drawer-title" },
      ],
    },
    {
      slug: "toast",
      state: "open",
      reference: { url: `${geist}/toast`, setup: [{ click: "section:has(#default) [data-geist-button]" }, { waitFor: "[data-geist-toast]" }, { wait: 800 }] },
      replica: { url: specimen("toast", "Toast"), setup: [{ click: "text=Save changes" }, { waitFor: ".ui-toast" }, { wait: 800 }] },
      parts: [{ name: "Toast", reference: "[data-geist-toast]", replica: ".ui-toast", compareWidth: true, ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] }],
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
      parts: [{ name: "Skeleton", reference: "[data-geist-skeleton] >> nth=0", replica: ".ui-skeleton" }],
    },
    {
      slug: "progress",
      state: "rest",
      reference: { url: `${geist}/progress` },
      replica: { url: specimen("progress", "Progress") },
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
      replica: { url: specimen("empty", "Empty") },
      parts: [
        { name: "Frame", reference: "section:has(#blank-slate) .w-full.p-6 > div", replica: ".ui-empty" },
        { name: "Icon", reference: "section:has(#blank-slate) div[aria-hidden=true]", replica: ".ui-empty-icon", ignore: inherited },
        { name: "Title", reference: 'section:has(#blank-slate) div:text-is("Title")', replica: ".ui-empty-title" },
      ],
    },
    {
      slug: "label",
      state: "rest",
      reference: { url: `${geist}/label` },
      replica: { url: "/fixture/label?children=This%20is%20a%20label" },
      parts: [{ name: "Label", reference: "section:has(#with-input) label > div", replica: ".ui-label" }],
    },
    {
      slug: "link",
      state: "rest",
      reference: { url: `${geist}/empty-state` },
      replica: { url: specimen("link", "Link") },
      parts: [{ name: "Link", reference: footerLink, replica: ".ui-link", ignore: ["transition"] }],
    },
    {
      slug: "link",
      state: "hover",
      reference: { url: `${geist}/empty-state`, setup: hover(footerLink) },
      replica: { url: specimen("link", "Link"), setup: hover(".ui-link") },
      parts: [{ name: "Link", reference: footerLink, replica: ".ui-link", ignore: ["transition"] }],
    },
    {
      slug: "link",
      state: "focus-visible",
      reference: { url: `${geist}/empty-state`, setup: focus(footerLink) },
      replica: { url: specimen("link", "Link"), setup: focus(".ui-link") },
      parts: [{ name: "Link", reference: footerLink, replica: ".ui-link", ignore: ["transition"] }],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: `${geist}/fieldset` },
      replica: { url: specimen("card", "Card") },
      parts: [
        { name: "Card", reference: fieldset, replica: ".ui-card" },
        { name: "Header", reference: `${fieldset} [data-geist-fieldset-content]`, replica: ".ui-card-header", ignore: ["height"] },
        { name: "Title", reference: `${fieldset} h4`, replica: ".ui-card-title" },
        { name: "Description", reference: `${fieldset} [data-geist-fieldset-subtitle]`, replica: ".ui-card-description", ignore: ["height"] },
        { name: "Footer", reference: `${fieldset} [data-geist-fieldset-footer]`, replica: ".ui-card-footer" },
      ],
    },
    {
      slug: "banner",
      state: "rest",
      reference: { url: `${geist}/note` },
      replica: { url: specimen("banner", "Banner") },
      parts: [
        { name: "Banner", reference: "section:has(#action) [data-slot=note] >> nth=0", replica: ".ui-banner" },
        { name: "Icon", reference: "section:has(#action) [data-slot=note-icon] >> nth=0", replica: ".ui-banner-icon" },
        { name: "Description", reference: "section:has(#action) [data-slot=note-content] >> nth=0", replica: ".ui-banner-description", ignore: ["height"] },
      ],
    },
    {
      slug: "spinner",
      state: "rest",
      reference: { url: `${geist}/spinner` },
      replica: { url: "/fixture/spinner" },
      parts: [
        { name: "Spinner", reference: 'section:has(#default-size) [data-testid="geistcn/spinner"]', replica: ".ui-spinner", compareWidth: true, ignore: ["marks", "background-color", "font-family", "transform"] },
        { name: "Bar", reference: 'section:has(#default-size) [data-testid="geistcn/spinner"] > div >> nth=0', replica: ".ui-spinner", ignore: ["height", "transform", "opacity", ...radii] },
      ],
    },
    {
      slug: "separator",
      state: "rest",
      reference: { url: `${geist}/separator` },
      parts: [
        { name: "Horizontal", reference: "section:has(#horizontal) [data-slot=separator]", replica: ".ui-separator[data-orientation=horizontal] >> nth=0" },
        { name: "Vertical", reference: "section:has(#vertical) [data-slot=separator] >> nth=0", replica: ".ui-separator[data-orientation=vertical] >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "button-group",
      state: "rest",
      reference: { url: `${geist}/split-button` },
      replica: { url: specimen("button-group", "ButtonGroup") },
      parts: [{ name: "Group", reference: split, replica: ".ui-button-group", ignore: ["height"] }],
    },
    {
      slug: "input-group",
      state: "rest",
      reference: { url: `${geist}/search-input` },
      replica: { url: specimen("input-group", "InputGroup") },
      parts: [
        { name: "Group", reference: search, replica: ".ui-input-group" },
        { name: "Input", reference: searchInput, replica: ".ui-input-group-input" },
        { name: "Addon", reference: `${search} [data-geist-input-prefix]`, replica: ".ui-input-group-addon >> nth=0" },
      ],
    },
    {
      slug: "input-group",
      state: "hover",
      reference: { url: `${geist}/search-input`, setup: hover(search) },
      replica: { url: specimen("input-group", "InputGroup"), setup: hover(".ui-input-group") },
      parts: [{ name: "Group", reference: search, replica: ".ui-input-group" }],
    },
    {
      slug: "input-group",
      state: "focus-visible",
      reference: { url: `${geist}/search-input`, setup: focus(searchInput) },
      replica: { url: specimen("input-group", "InputGroup"), setup: focus(".ui-input-group-input") },
      parts: [{ name: "Group", reference: search, replica: ".ui-input-group" }],
    },
    {
      slug: "field",
      state: "rest",
      reference: { url: `${geist}/label` },
      replica: { url: specimen("field", "Field") },
      parts: [
        { name: "Field", reference: "section:has(#with-input) div:has(> label):has(> [data-geist-input-wrapper])", replica: ".ui-field", ignore: ["row-gap", "column-gap"] },
        { name: "Label", reference: "section:has(#with-input) label > div", replica: ".ui-field-label" },
      ],
    },
    {
      slug: "field",
      state: "error",
      reference: { url: `${geist}/error` },
      replica: { url: specimen("field", "FieldError"), setup: [{ click: ".ui-field input" }, { press: "a" }, { press: "Backspace" }, { press: "Tab" }, { waitFor: ".ui-field-error" }, { wait: 300 }] },
      parts: [
        { name: "Error", reference: "section:has(#default) [data-geist-error]", replica: ".ui-field-error" },
        { name: "Icon", reference: "section:has(#default) [data-geist-error] > div[aria-hidden=true]", replica: ".ui-field-error::before", ignore: ["background-color"] },
      ],
    },
    {
      slug: "scroll-area",
      state: "rest",
      reference: { url: `${geist}/scroller` },
      replica: { url: specimen("scroll-area", "ScrollArea") },
      parts: [
        { name: "Root", reference: "section:has(#vertical) [data-geist-scroller]", replica: ".ui-scroll-area" },
        { name: "Viewport", reference: "section:has(#vertical) [data-geist-scroller-container]", replica: ".ui-scroll-area-viewport", ignore: ["transition"] },
      ],
    },
    {
      slug: "file-tree",
      state: "rest",
      reference: { url: `${geist}/file-tree` },
      replica: { url: specimen("file-tree", "FileTree") },
      parts: [
        { name: "Tree", reference: "section:has(#default) div:has(> li[title=app])", replica: ".ui-file-tree" },
        { name: "Folder", reference: treeFolder, replica: replicaFolder, ignore: ["row-gap", "column-gap"] },
        { name: "Name", reference: `${treeFolder} > span:last-child`, replica: `${replicaFolder} >> .ui-file-tree-name` },
        { name: "File", reference: 'section:has(#default) li[title="index.js"] > a', replica: ".ui-file-tree-file >> nth=1", ignore: ["row-gap", "column-gap"] },
      ],
    },
    {
      slug: "file-tree",
      state: "hover",
      reference: { url: `${geist}/file-tree`, setup: hover(treeFolder) },
      replica: { url: specimen("file-tree", "FileTree"), setup: hover(replicaFolder) },
      parts: [{ name: "Folder", reference: treeFolder, replica: replicaFolder, ignore: ["row-gap", "column-gap"] }],
    },
    {
      slug: "file-tree",
      state: "focus-visible",
      reference: { url: `${geist}/file-tree`, setup: focus(treeFolder) },
      replica: { url: specimen("file-tree", "FileTree"), setup: focus(replicaFolder) },
      parts: [{ name: "Folder", reference: treeFolder, replica: replicaFolder, ignore: ["row-gap", "column-gap"] }],
    },
    {
      slug: "autocomplete",
      state: "rest",
      reference: { url: `${geist}/combobox` },
      replica: { url: specimen("autocomplete", "Autocomplete") },
      parts: [{ name: "Input", reference: combobox, replica: ".ui-autocomplete-input", frame: { reference: "section:has(#uncontrolled) div:has(> input)" } }],
    },
    {
      slug: "autocomplete",
      state: "focus-visible",
      reference: { url: `${geist}/combobox`, setup: focus(combobox) },
      replica: { url: specimen("autocomplete", "Autocomplete"), setup: focus(".ui-autocomplete-input") },
      parts: [{ name: "Input", reference: combobox, replica: ".ui-autocomplete-input", frame: { reference: "section:has(#uncontrolled) div:has(> input)" } }],
    },
    {
      slug: "autocomplete",
      state: "open",
      reference: { url: `${geist}/combobox`, setup: openCombobox },
      replica: { url: specimen("autocomplete", "Autocomplete"), setup: openAutocomplete },
      parts: [
        { name: "Popup", reference: `${list} >> xpath=..`, replica: ".ui-autocomplete-popup", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "Item", reference: `${list} [role=option][aria-selected=false] >> nth=1`, replica: ".ui-autocomplete-item:not([data-highlighted]) >> nth=1" },
      ],
    },
    {
      slug: "autocomplete",
      state: "highlighted",
      reference: { url: `${geist}/combobox`, setup: [...openCombobox, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: specimen("autocomplete", "Autocomplete"), setup: [...openAutocomplete, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: `${list} [role=option][aria-selected=true]`, replica: ".ui-autocomplete-item[data-highlighted]" }],
    },
    {
      slug: "context-menu",
      state: "open",
      reference: { url: `${geist}/context-menu`, setup: rightClick("section:has(#default) span[data-state] > div") },
      replica: { url: specimen("context-menu", "ContextMenu"), setup: rightClick(".ui-context-menu-trigger") },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup" },
        { name: "Item", reference: "[role=menuitem]:not([data-highlighted]) >> nth=1", replica: ".ui-menu-item:not([data-highlighted]) >> nth=1" },
      ],
    },
    {
      slug: "context-menu",
      state: "highlighted",
      reference: { url: `${geist}/context-menu`, setup: [...rightClick("section:has(#default) span[data-state] > div"), { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: specimen("context-menu", "ContextMenu"), setup: [...rightClick(".ui-context-menu-trigger"), { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: "[role=menuitem][data-highlighted]", replica: ".ui-menu-item[data-highlighted]" }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: { url: `${geist}/command-menu`, setup: openCmdk },
      replica: { url: specimen("command-palette", "CommandPalette"), setup: openPalette },
      parts: [
        { name: "Popup", reference: cmdk, replica: ".ui-command-palette" },
        { name: "Input", reference: `${cmdk} [cmdk-input]`, replica: ".ui-command-palette-input" },
        { name: "Group", reference: `${cmdk} [cmdk-group-heading] >> nth=1`, replica: ".ui-command-palette-group-label >> nth=1" },
        { name: "Item", reference: `${cmdk} [cmdk-item]:not([aria-selected=true]) >> nth=0`, replica: ".ui-command-palette-item:not([data-highlighted]) >> nth=1" },
      ],
    },
    {
      slug: "command-palette",
      state: "highlighted",
      reference: { url: `${geist}/command-menu`, setup: openCmdk },
      replica: { url: specimen("command-palette", "CommandPalette"), setup: openPalette },
      parts: [{ name: "Item", reference: `${cmdk} [cmdk-item][aria-selected=true]`, replica: ".ui-command-palette-item[data-highlighted]" }],
    },
    {
      slug: "alert-dialog",
      state: "open",
      reference: { url: `${geist}/destructive-action-modal`, setup: [{ click: "section:has(#default) [data-geist-button]" }, { waitFor: "[data-geist-modal]" }, { mouse: [4, 4] }, { wait: 800 }] },
      replica: { url: specimen("alert-dialog", "AlertDialog"), setup: [{ click: "text=Delete project" }, { waitFor: ".ui-alert-dialog-popup" }, { focus: "#confirm" }, { mouse: [4, 4] }, { wait: 800 }] },
      parts: [
        { name: "Popup", reference: "[data-geist-modal]", replica: ".ui-alert-dialog-popup", ignore: [...inherited] },
        { name: "Title", reference: "[data-geist-modal-title]", replica: ".ui-alert-dialog-title" },
        { name: "Description", reference: "[data-geist-modal-subtitle]", replica: ".ui-alert-dialog-description" },
      ],
    },
    {
      slug: "code-block",
      state: "rest",
      reference: { url: `${geist}/code-block` },
      replica: { url: specimen("code-block", "CodeBlock") },
      parts: [
        { name: "Block", reference: "section:has(#default) [data-geist-code-block]", replica: ".ui-code-block" },
        { name: "Header", reference: "section:has(#default) [data-section=tabs]", replica: ".ui-code-block-header" },
        { name: "Title", reference: "section:has(#default) [data-section=tabs] span >> nth=0", replica: ".ui-code-block-title" },
        { name: "Content", reference: "section:has(#default) [data-section=content]", replica: ".ui-code-block-content", ignore: ["padding-top", "padding-bottom", "background-color"] },
        { name: "Line", reference: "section:has(#default) [data-geist-code-block-line] >> nth=0", replica: ".ui-code-block-line >> nth=0" },
        { name: "Number", reference: "section:has(#default) [data-geist-code-block-line] >> nth=0 >> button", replica: ".ui-code-block-line >> nth=0::before", compareWidth: true },
      ],
    },
    {
      slug: "code-block",
      state: "copy-hover",
      reference: { url: `${geist}/code-block`, setup: hover("section:has(#default) [data-section=tabs] [data-geist-button]") },
      replica: { url: specimen("code-block", "CodeBlock"), setup: hover(".ui-code-block-copy") },
      parts: [{ name: "Copy", reference: "section:has(#default) [data-section=tabs] [data-geist-button]", replica: ".ui-code-block-copy" }],
    },
    {
      slug: "code-block",
      state: "copy-focus-visible",
      reference: { url: `${geist}/code-block`, setup: focus("section:has(#default) [data-section=tabs] [data-geist-button]") },
      replica: { url: specimen("code-block", "CodeBlock"), setup: focus(".ui-code-block-copy") },
      parts: [{ name: "Copy", reference: "section:has(#default) [data-section=tabs] [data-geist-button]", replica: ".ui-code-block-copy" }],
    },
    {
      slug: "navigation-menu",
      state: "rest",
      reference: { url: "https://vercel.com/" },
      parts: navParts,
    },
    {
      slug: "navigation-menu",
      state: "hover",
      reference: { url: "https://vercel.com/", setup: hover(products) },
      replica: { setup: hover(workspace) },
      parts: navParts,
    },
    {
      slug: "navigation-menu",
      state: "focus-visible",
      reference: { url: "https://vercel.com/", setup: focus(products) },
      replica: { setup: focus(workspace) },
      parts: navParts,
    },
    {
      slug: "navigation-menu",
      state: "open",
      reference: { url: "https://vercel.com/", setup: [{ click: products }, { waitFor: "#nav-panel-products a" }, { wait: 800 }] },
      replica: { setup: [{ click: workspace }, { waitFor: ".ui-navigation-menu-popup" }, { wait: 800 }] },
      parts: navParts,
    },
    {
      slug: "breadcrumbs",
      state: "rest",
      reference: { url: `${geist}/breadcrumbs` },
      replica: { url: specimen("breadcrumbs", "Breadcrumbs") },
      parts: [
        { name: "List", reference: "section:has(#active) nav[aria-label=Breadcrumb] ol", replica: ".ui-breadcrumbs-list" },
        { name: "Crumb", reference: crumb, replica: ".ui-breadcrumbs-item >> nth=0", ignore: ["transition"] },
        { name: "Current", reference: "section:has(#active) li[aria-current]", replica: ".ui-breadcrumbs-item:has(.ui-breadcrumbs-page)", ignore: ["transition"] },
        { name: "Separator", reference: `${crumb} >> svg`, replica: ".ui-breadcrumbs-separator svg >> nth=0", ignore: ["background-color"] },
      ],
    },
    {
      slug: "breadcrumbs",
      state: "hover",
      reference: { url: `${geist}/breadcrumbs`, setup: hover(crumb) },
      replica: { url: specimen("breadcrumbs", "Breadcrumbs"), setup: hover(".ui-breadcrumbs-item >> nth=0") },
      parts: [{ name: "Crumb", reference: crumb, replica: ".ui-breadcrumbs-item >> nth=0", frame: { reference: "section:has(#active) nav[aria-label=Breadcrumb] ol", replica: ".ui-breadcrumbs-list" }, ignore: ["width", "transition"] }],
    },
    {
      slug: "meter",
      state: "rest",
      reference: { url: `${geist}/progress` },
      replica: { url: specimen("meter", "Meter") },
      parts: [{ name: "Track", reference: "section:has(#default) progress", replica: ".ui-meter-track >> nth=0", ignore: inherited }],
    },
    {
      slug: "tag",
      state: "rest",
      reference: { url: `${geist}/badge` },
      replica: { url: specimen("tag", "Tag") },
      parts: [{ name: "Tag", reference: "section:has(#pill) a[data-zone] >> nth=1", replica: ".ui-tag >> nth=0" }],
    },
    {
      slug: "data-table",
      state: "rest",
      reference: { url: `${geist}/table` },
      replica: { url: specimen("data-table", "DataTable") },
      parts: [
        { name: "Table", reference: "section:has(#interactive-table) table", replica: ".ui-data-table .ui-table" },
        { name: "Head", reference: "section:has(#interactive-table) th >> nth=1", replica: ".ui-data-table .ui-table-head >> nth=1" },
        { name: "Cell", reference: `${tableRow} >> td >> nth=1`, replica: `${dataRow} >> .ui-table-cell >> nth=1` },
      ],
    },
    {
      slug: "data-table",
      state: "hover",
      reference: { url: `${geist}/table`, setup: hover(`${tableRow} >> td >> nth=1`) },
      replica: { url: specimen("data-table", "DataTable"), setup: hover(`${dataRow} >> .ui-table-cell >> nth=1`) },
      parts: [{ name: "Cell", reference: `${tableRow} >> td >> nth=1`, replica: `${dataRow} >> .ui-table-cell >> nth=1` }],
    },
    {
      slug: "preview-card",
      state: "open",
      reference: { url: `${geist}/context-card`, setup: [...hover(contextTop), { waitFor: contextCard }, { wait: 600 }] },
      replica: { url: specimen("preview-card", "PreviewCard"), setup: [...hover(".ui-preview-card-trigger"), { waitFor: ".ui-preview-card-popup" }, { wait: 600 }] },
      parts: [
        { name: "Card", reference: contextCard, replica: ".ui-preview-card-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", "transform", "translate", "transition"] },
        { name: "Content", reference: `${contextCard} div.p-3`, replica: ".ui-preview-card-popup", ignore: ["height", "background-color", "box-shadow", "row-gap", "column-gap", "transform", "translate", "transition", ...radii] },
        { name: "Tip", reference: `${contextCard} > div:has(> svg)`, replica: ".ui-preview-card-popup >> nth=0::before", ignore: ["background-color", "background-image", "rotate", "transform", "translate"] },
      ],
    },
    {
      slug: "popover",
      state: "open",
      reference: { url: `${geist}/menu`, setup: openMenu },
      replica: { setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 500 }, { mouse: [4, 4] }] },
      parts: [{ name: "Popup", reference: menu, replica: ".ui-popover-popup", ignore: ["marks", "height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap"] }],
    },
    {
      slug: "prompt-input",
      state: "rest",
      reference: { url: v0, setup: [{ evaluate: "document.activeElement?.blur()" }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: specimen("prompt-input", "PromptInput") },
      parts: [
        { name: "Frame", reference: v0Form, replica: ".ui-prompt-input >> nth=0", ignore: ["height", "font-family"] },
        { name: "Textarea", reference: v0Editor, replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "prompt-input",
      state: "focus-visible",
      reference: { url: v0, setup: [{ click: v0Editor }, { wait: 400 }] },
      replica: { url: specimen("prompt-input", "PromptInput"), setup: [{ click: ".ui-prompt-input-textarea >> nth=0" }, { wait: 400 }] },
      parts: [
        { name: "Frame", reference: v0Form, replica: ".ui-prompt-input >> nth=0", ignore: ["height", "font-family"] },
        { name: "Textarea", reference: v0Editor, replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "suggestion",
      state: "rest",
      reference: { url: v0 },
      replica: { url: specimen("suggestion", "Suggestion") },
      parts: [{ name: "Suggestion", reference: v0Pill, replica: ".ui-suggestion >> nth=0", ignore: ["transition"] }],
    },
    {
      slug: "suggestion",
      state: "hover",
      reference: { url: v0, setup: hover(v0Pill) },
      replica: { url: specimen("suggestion", "Suggestion"), setup: hover(".ui-suggestion >> nth=0") },
      parts: [{ name: "Suggestion", reference: v0Pill, replica: ".ui-suggestion >> nth=0", ignore: ["transition"] }],
    },
    {
      slug: "suggestion",
      state: "focus-visible",
      reference: { url: v0, setup: focus(v0Pill) },
      replica: { url: specimen("suggestion", "Suggestion"), setup: focus(".ui-suggestion >> nth=0") },
      parts: [{ name: "Suggestion", reference: v0Pill, replica: ".ui-suggestion >> nth=0", ignore: ["transition", "box-shadow"] }],
    },
    {
      slug: "model-selector",
      state: "rest",
      reference: { url: v0 },
      replica: { url: specimen("model-selector", "ModelSelector") },
      parts: [{ name: "Trigger", reference: v0Model, replica: ".ui-model-selector-trigger >> nth=0", ignore: ["transition"] }],
    },
    {
      slug: "model-selector",
      state: "hover",
      reference: { url: v0, setup: hover(v0Model) },
      replica: { url: specimen("model-selector", "ModelSelector"), setup: hover(".ui-model-selector-trigger >> nth=0") },
      parts: [{ name: "Trigger", reference: v0Model, replica: ".ui-model-selector-trigger >> nth=0", ignore: ["transition"] }],
    },
    {
      slug: "model-selector",
      state: "focus-visible",
      reference: { url: v0, setup: focus(v0Model) },
      replica: { url: specimen("model-selector", "ModelSelector"), setup: focus(".ui-model-selector-trigger >> nth=0") },
      parts: [{ name: "Trigger", reference: v0Model, replica: ".ui-model-selector-trigger >> nth=0", ignore: ["transition", "box-shadow"] }],
    },
    {
      slug: "model-selector",
      state: "open",
      reference: { url: v0, setup: openModel },
      replica: { url: specimen("model-selector", "ModelSelector"), setup: replicaModel },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-model-selector-popup", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "Item", reference: "[role=menu] [role^=menuitem] >> nth=1", replica: ".ui-model-selector-item >> nth=1", ignore: ["min-height", "padding-top", "padding-right", "padding-bottom", "padding-left", "transition"] },
      ],
    },
    {
      slug: "text",
      state: "heading-32",
      reference: { url: `${geist}/typography` },
      replica: { url: specimen("text", "TextHeading32") },
      parts: [{ name: "Text", reference: '.text-heading-32:has-text("Heading 32") >> nth=0', replica: ".ui-text", ignore: ["width"] }],
    },
    {
      slug: "text",
      state: "heading-20",
      reference: { url: `${geist}/typography` },
      replica: { url: specimen("text", "TextHeading20") },
      parts: [{ name: "Text", reference: '.text-heading-20:has-text("Heading 20") >> nth=0', replica: ".ui-text", ignore: ["width"] }],
    },
    {
      slug: "text",
      state: "heading-16",
      reference: { url: `${geist}/typography` },
      replica: { url: specimen("text", "TextHeading16") },
      parts: [{ name: "Text", reference: '.text-heading-16:has-text("Heading 16") >> nth=0', replica: ".ui-text", ignore: ["width"] }],
    },
    {
      slug: "text",
      state: "heading-14",
      reference: { url: `${geist}/typography` },
      replica: { url: "/fixture/text?variant=heading-14&children=Heading%2014" },
      parts: [{ name: "Text", reference: '.text-heading-14:has-text("Heading 14") >> nth=0', replica: ".ui-text" }],
    },
    {
      slug: "text",
      state: "copy-14",
      reference: { url: `${geist}/typography` },
      replica: { url: specimen("text", "TextCopy14") },
      parts: [{ name: "Text", reference: '.text-copy-14:has-text("Copy 14") >> nth=0', replica: ".ui-text", ignore: ["width"] }],
    },
    {
      slug: "text",
      state: "copy-13",
      reference: { url: `${geist}/typography` },
      replica: { url: "/fixture/text?variant=copy-13&children=Copy%2013" },
      parts: [{ name: "Text", reference: '.text-copy-13:has-text("Copy 13") >> nth=0', replica: ".ui-text" }],
    },
    {
      slug: "text",
      state: "label-14",
      reference: { url: `${geist}/typography` },
      replica: { url: specimen("text", "TextLabel14") },
      parts: [{ name: "Text", reference: '.text-label-14:has-text("Label 14") >> nth=0', replica: ".ui-text", ignore: ["width"] }],
    },
    {
      slug: "text",
      state: "label-13",
      reference: { url: `${geist}/typography` },
      replica: { url: specimen("text", "TextLabel13") },
      parts: [{ name: "Text", reference: '.text-label-13:has-text("Label 13") >> nth=0', replica: ".ui-text", ignore: ["width"] }],
    },
    {
      slug: "text",
      state: "label-12",
      reference: { url: `${geist}/typography` },
      replica: { url: specimen("text", "TextLabel12") },
      parts: [{ name: "Text", reference: '.text-label-12:has-text("Label 12") >> nth=0', replica: ".ui-text", ignore: ["width"] }],
    },
  ],
} satisfies StyleTargets;
