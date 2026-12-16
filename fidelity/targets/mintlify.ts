import type { Step, StyleTargets, Target } from "../lib/types.ts";

const login = "https://app.mintlify.com/login";
const email = "input[data-component-item=input-control][type=email]";
const blur: Step[] = [{ evaluate: "document.activeElement.blur()" }, { wait: 300 }];
const focus = (selector: string): Step[] => [{ tabTo: selector }, { wait: 400 }];

// Mentha is Mintlify's design system. Its site shows every component with a labelled example, so the replica holds the
// same content and the whole example is compared.
const mentha = "https://www.mintlify.design/components";
const figure = (heading?: string) => (heading ? `main div:has(> div > h3:has-text("${heading}")) > div > figure >> nth=0` : "main figure >> nth=0");
// Mentha's script measures the thinnest border a screen can draw, then moves parts onto whole pixels. A browser that
// emulates a 2x screen answers 1px where a real one answers 0.5px, so give it the real answer and let it run again.
const hairline: Step = {
  evaluate: `(() => {
    const read = window.getComputedStyle.bind(window);
    window.getComputedStyle = (el, pseudo) => (el.style?.borderTopWidth === "0.01px" ? { borderTopWidth: "0.5px" } : read(el, pseudo));
    window.__menthaHairline?.refresh();
  })()`,
};
// The site lays its page colour behind some parts to hide the dots of the example's frame. It isn't part of them. It also
// centres each example, which starts some on a fraction of a pixel, so they start at the frame's edge instead.
const stage: Step = {
  evaluate: `document.head.insertAdjacentHTML("beforeend", "<style>" +
    "main figure{justify-content:flex-start!important}" +
    "[data-stage] :is([data-component-item=alert],[data-component-item=badge],[data-component-item=skeleton],[data-component-item=button]:is([data-variant=tertiary],[data-active]),[data-component-item=pagination-page][aria-current=page])::before{content:none!important}" +
    "[data-stage] [data-variant=segmented] [data-component-item=tabs-list]{background:var(--tabs-list-bg)!important}" +
    "</style>")`,
};
const still: Step[] = [{ mouse: [4, 4] }, { wait: 400 }];
const point = (selector: string): Step[] => [{ hover: selector }, { wait: 400 }];
const open = (selector: string): Step[] => [{ click: selector }, { wait: 800 }, ...still];
// Opens the list with something chosen, so both lay it over the trigger.
const choose = (selector: string): Step[] => [{ click: selector }, { wait: 800 }, { click: '[role=option]' }, { wait: 800 }, ...open(selector)];
const reveal = (selector: string): Step[] => [{ wait: 1500 }, { hover: selector }, { wait: 1000 }];

type Example = {
  slug: string;
  state?: string;
  /** The component's page on mintlify.design, when it has another name there. */
  page?: string;
  /** The heading above the example. The page's first example otherwise. */
  heading?: string;
  specimen: string;
  real: string;
  ours: string;
  act?: (selector: string) => Step[];
  /** What opens the part, which then sits outside the example. */
  opener?: { real: string; ours: string };
  /** What takes keyboard focus, when that isn't the part itself. */
  control?: { real: string; ours: string };
  ignore?: string[];
};

const example = ({ slug, state = "rest", page = slug, heading, specimen, real, ours, act, opener, control, ignore }: Example): Target => {
  const within = (selector: string) => `${figure(heading)} >> ${selector}`;
  const on = opener ?? control ?? { real, ours };
  return {
    slug,
    state,
    reference: { url: `${mentha}/${page}`, setup: [hairline, stage, ...(act?.(within(on.real)) ?? [])] },
    replica: { url: `/fixture/${slug}?specimen=${specimen}`, setup: act?.(on.ours) },
    parts: [{ name: slug.replace(/(^|-)([a-z])/g, (_, dash, letter: string) => (dash ? " " : "") + letter.toUpperCase()), reference: opener ? real : within(real), replica: ours, ...(ignore && { ignore }) }],
  };
};
const item = (name: string, nth = 0) => `[data-component-item=${name}] >> nth=${nth}`;
const every = (base: Example): Target[] => [
  example(base),
  example({ ...base, control: undefined, state: base.state && base.state !== "rest" ? `${base.state}-hover` : "hover", act: point }),
  example({ ...base, state: base.state && base.state !== "rest" ? `${base.state}-focus-visible` : "focus-visible", act: focus }),
];
// Mentha rings a wrapper and pads the control inside it. The text's position shows the padding either way.
const padding = ["padding-top", "padding-right", "padding-bottom", "padding-left"];
// The same goes for the words in a tab or a segment, which carry part of its side padding.
const label = ["padding-left", "padding-right"];
// What a toast paints sits on a card inside the part that moves.
const moving = ["transition", "transition-property", "transition-duration", "transition-timing-function", "transition-delay"];
// A browser draws the real caret itself, so it isn't among the page's values. The replica draws its own.
// Mentha writes its line numbers as one block of text. One element per line draws the same and compares line by line.
const number: Step = {
  evaluate: `document.querySelectorAll("[data-component-item=code-block-gutter] > span").forEach((gutter) =>
    gutter.replaceChildren(...gutter.textContent.trim().split("\\n").map((line) => Object.assign(document.createElement("div"), { textContent: line }))))`,
};
const uncaret: Step = { evaluate: `document.head.insertAdjacentHTML("beforeend", "<style>.ui-otp-field-caret{display:none}</style>")` };
// The marker is measured as the page loads, before the example moves to the frame's edge. Choosing again measures it there.
const reselect = (selector: string): Step[] => [{ click: `${selector} >> button >> nth=1` }, { wait: 400 }, { click: `${selector} >> button >> nth=0` }, { wait: 600 }, ...still];
const variants = ["primary", "brand", "secondary", "tertiary", "ghost", "destructive"];

export default {
  style: "mintlify",
  source: "Mentha, Mintlify's design system, at mintlify.design, and the sign-in form at app.mintlify.com",
  platform: "web",
  theme: { mode: "media" },
  targets: [
    ...variants.flatMap((variant, index) =>
      every({ slug: "button", state: variant, heading: "Variants", specimen: "ButtonVariants", real: item("button", index), ours: `.ui-button[data-variant=${variant}]` }),
    ),
    example({ slug: "button", state: "sizes", heading: "Sizes and icons", specimen: "ButtonSizes", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "button", state: "shortcut", heading: "Shortcut", specimen: "ButtonShortcut", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "button-group", specimen: "ButtonGroup", real: item("button-group"), ours: ".ui-button-group" }),
    example({ slug: "button-group", state: "split", heading: "Split button", specimen: "ButtonGroupSplit", real: item("button-group"), ours: ".ui-button-group" }),
    example({ slug: "badge", state: "alert", heading: "Alert colors", specimen: "BadgeAlert", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "badge", state: "palette", heading: "Palette colors", specimen: "BadgePalette", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "avatar", state: "sizes", heading: "Sizes", specimen: "AvatarSizes", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "kbd", heading: "Modifiers and named keys", specimen: "Kbd", real: "> *", ours: "[data-specimen]" }),
    ...every({ slug: "link", specimen: "Link", real: item("link-box"), ours: ".ui-link", control: { real: item("link"), ours: ".ui-link" } }),
    example({ slug: "separator", page: "divider", specimen: "Separator", real: item("divider-line"), ours: ".ui-separator" }),
    example({ slug: "spinner", page: "button", heading: "Loading", specimen: "Spinner", real: item("button"), ours: ".ui-button", act: (selector) => [{ click: selector }, { wait: 500 }] }),
    example({ slug: "skeleton", specimen: "Skeleton", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "switch", specimen: "Switch", real: item("switch-field"), ours: ".ui-field" }),
    example({ slug: "switch", state: "list", heading: "Settings list", specimen: "SwitchList", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "switch", state: "focus-visible", specimen: "Switch", real: item("switch-track"), ours: ".ui-switch", act: focus, control: { real: item("switch"), ours: ".ui-switch" } }),
    example({ slug: "checkbox", specimen: "Checkbox", real: item("checkbox-field"), ours: ".ui-field" }),
    example({ slug: "checkbox", state: "hover", specimen: "Checkbox", real: item("checkbox"), ours: ".ui-checkbox", act: point }),
    example({ slug: "checkbox", state: "focus-visible", specimen: "Checkbox", real: item("checkbox"), ours: ".ui-checkbox", act: focus }),
    example({ slug: "checkbox-group", page: "checkbox", heading: "Select all", specimen: "CheckboxGroup", real: "> *", ours: "[data-specimen]" }),
    example({ slug: "radio-group", page: "radio", specimen: "RadioGroup", real: item("radio-field"), ours: "[data-specimen]" }),
    example({ slug: "radio-group", state: "focus-visible", page: "radio", specimen: "RadioGroup", real: item("radio"), ours: ".ui-radio-group-item >> nth=0", act: focus }),
    ...every({ slug: "input", specimen: "Field", real: item("input-group"), ours: ".ui-input", control: { real: item("input-control"), ours: ".ui-input" }, ignore: padding }),
    example({ slug: "field", page: "input", specimen: "Field", real: item("input"), ours: ".ui-field" }),
    example({ slug: "field", state: "invalid", page: "input", heading: "Validation", specimen: "FieldInvalid", real: item("input"), ours: ".ui-field" }),
    example({ slug: "label", page: "input", specimen: "Field", real: item("input-label"), ours: ".ui-field-label" }),
    ...every({ slug: "input-group", page: "input", heading: "Search with a shortcut", specimen: "InputGroup", real: item("input-group"), ours: ".ui-input-group", control: { real: item("input-control"), ours: ".ui-input-group-input" } }),
    ...every({ slug: "textarea", specimen: "Textarea", real: item("textarea-group"), ours: ".ui-textarea", control: { real: item("textarea-control"), ours: ".ui-textarea" }, ignore: padding }),
    ...every({ slug: "number-field", page: "number-input", specimen: "NumberField", real: item("number-input-group"), ours: ".ui-number-field-group", control: { real: item("number-input-control"), ours: ".ui-number-field-input" } }),
    example({ slug: "otp-field", page: "otp-input", specimen: "OtpField", real: item("otp-input-group"), ours: ".ui-otp-field" }),
    example({ slug: "otp-field", state: "focus-visible", page: "otp-input", specimen: "OtpField", real: item("otp-input-slot"), ours: ".ui-otp-field-input >> nth=0", act: (selector) => [uncaret, ...focus(selector)], control: { real: item("otp-input-slot"), ours: ".ui-otp-field input" } }),
    ...every({ slug: "select", specimen: "Select", real: item("select-trigger"), ours: ".ui-select-trigger" }),
    example({ slug: "select", state: "open", specimen: "Select", real: item("select-popup"), ours: ".ui-select-popup", act: choose, opener: { real: item("select-trigger"), ours: ".ui-select-trigger" } }),
    ...every({ slug: "combobox", specimen: "Combobox", real: item("combobox-input-group"), ours: ".ui-input-group", control: { real: item("combobox-input"), ours: ".ui-combobox-input" } }),
    example({ slug: "combobox", state: "open", specimen: "Combobox", real: item("combobox-popup"), ours: ".ui-combobox-popup", act: open, opener: { real: item("combobox-input"), ours: ".ui-combobox-input" } }),
    example({ slug: "tabs", specimen: "Tabs", real: item("tabs-list"), ours: ".ui-tabs-list" }),
    example({ slug: "tabs", state: "hover", specimen: "Tabs", real: item("tabs-tab", 1), ours: ".ui-tabs-tab >> nth=1", act: point, ignore: label }),
    example({ slug: "tabs", state: "focus-visible", specimen: "Tabs", real: item("tabs-tab"), ours: ".ui-tabs-tab >> nth=0", act: focus, ignore: label }),
    example({ slug: "tabs", state: "pill", heading: "Segmented", specimen: "TabsPill", real: item("tabs-list"), ours: ".ui-tabs-list" }),
    example({ slug: "toggle-group", page: "segmented-control", specimen: "ToggleGroup", real: item("segmented-control"), ours: ".ui-toggle-group-group", act: reselect }),
    example({ slug: "toggle-group", state: "hover", page: "segmented-control", specimen: "ToggleGroup", real: item("segmented-control-item", 1), ours: ".ui-toggle >> nth=1", act: point, ignore: label }),
    example({ slug: "toggle-group", state: "focus-visible", page: "segmented-control", specimen: "ToggleGroup", real: item("segmented-control-item"), ours: ".ui-toggle >> nth=0", act: focus, ignore: label }),
    example({ slug: "accordion", specimen: "Accordion", real: item("accordion"), ours: ".ui-accordion" }),
    example({ slug: "accordion", state: "hover", specimen: "Accordion", real: item("accordion-trigger", 1), ours: ".ui-accordion-trigger >> nth=1", act: point }),
    example({ slug: "accordion", state: "focus-visible", specimen: "Accordion", real: item("accordion-trigger"), ours: ".ui-accordion-trigger >> nth=0", act: focus }),
    example({ slug: "collapsible", heading: "With an icon", specimen: "Collapsible", real: item("collapsible"), ours: ".ui-collapsible" }),
    ...every({ slug: "card", specimen: "Card", real: item("card"), ours: ".ui-card", control: { real: item("card-link"), ours: ".ui-card a" } }),
    example({ slug: "banner", specimen: "Banner", real: item("alert"), ours: ".ui-banner", page: "alert" }),
    ...["default", "info", "success", "warning", "destructive"].map((variant, index) =>
      example({ slug: "banner", state: variant, page: "alert", heading: "Variants", specimen: "BannerVariants", real: item("alert", index), ours: `.ui-banner[data-variant=${variant}]` }),
    ),
    example({ slug: "dialog", state: "open", specimen: "Dialog", real: item("dialog-popup"), ours: ".ui-dialog-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "alert-dialog", state: "open", specimen: "AlertDialog", real: item("alert-dialog-popup"), ours: ".ui-alert-dialog-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "drawer", state: "open", specimen: "Drawer", real: item("drawer-popup"), ours: ".ui-drawer-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "popover", state: "open", specimen: "Popover", real: item("popover-popup"), ours: ".ui-popover-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "tooltip", state: "open", specimen: "Tooltip", real: "[data-component-item=tooltip-popup][data-open]", ours: ".ui-tooltip-popup", act: reveal, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "menu", state: "open", heading: "Icons and shortcuts", specimen: "Menu", real: item("menu-popup"), ours: ".ui-menu-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "menu", state: "checkbox", heading: "Checkbox items", specimen: "MenuCheckbox", real: item("menu-popup"), ours: ".ui-menu-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "menu", state: "highlighted", heading: "Icons and shortcuts", specimen: "Menu", real: item("menu-item", 1), ours: ".ui-menu-item >> nth=1", act: (selector) => [{ click: selector }, { wait: 600 }, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }], opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "toast", state: "open", heading: "With an action", specimen: "Toast", real: item("toast-card"), ours: ".ui-toast", ignore: moving, act: (selector) => [{ click: selector }, { wait: 900 }], opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "command-palette", state: "open", page: "command", heading: "Grouped results", specimen: "CommandPalette", real: item("command-popup"), ours: ".ui-command-palette", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "data-table", page: "table", specimen: "DataTable", real: item("table"), ours: ".ui-data-table" }),
    example({ slug: "table", page: "docs-table", specimen: "Table", real: item("docs-table"), ours: ".ui-table" }),
    example({ slug: "pagination", specimen: "Pagination", real: item("pagination-list"), ours: ".ui-pagination" }),
    example({ slug: "scroll-area", specimen: "ScrollArea", real: item("scroll-area"), ours: ".ui-scroll-area", act: point }),
    example({ slug: "file-tree", page: "tree", specimen: "FileTree", real: item("tree"), ours: ".ui-file-tree" }),
    example({ slug: "file-tree", state: "hover", page: "tree", specimen: "FileTree", real: item("tree-row"), ours: ".ui-file-tree-file >> nth=0", act: point }),
    example({ slug: "file-tree", state: "focus-visible", page: "tree", specimen: "FileTree", real: item("tree-row"), ours: ".ui-file-tree-file >> nth=0", act: focus, control: { real: item("tree-item"), ours: ".ui-file-tree-file >> nth=0" } }),
    example({ slug: "code-block", specimen: "CodeBlock", real: item("code-block"), ours: ".ui-code-block", act: () => [number] }),
    {
      slug: "form",
      state: "rest",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/form?specimen=LoginForm" },
      parts: [{ name: "Form", reference: `form:has(${email})`, replica: ".ui-form" }],
    },
    {
      slug: "text",
      state: "text-14",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/text?specimen=LoginSignUp" },
      parts: [{ name: "Text", reference: "p.text-14-regular >> nth=0", replica: ".ui-text" }],
    },
    {
      slug: "text",
      state: "text-13",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/text?specimen=LoginForgot" },
      parts: [{ name: "Text", reference: "a.text-13-regular >> nth=0", replica: ".ui-link" }],
    },
  ],
} satisfies StyleTargets;
