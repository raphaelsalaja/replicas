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

const rightClick = (selector: string, state: string): Step[] => [
  {
    evaluate: `(() => { const trigger = document.querySelector(${JSON.stringify(selector)}); const { x, y } = trigger.getBoundingClientRect(); trigger.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x + 10, clientY: y + 10, button: 2 })); })()`,
  },
  { waitFor: "[role=menu]" },
  { wait: 600 },
  ...still,
  ...(state === "highlighted" ? [{ press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }] : []),
];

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
    example({ slug: "badge", state: "alert", heading: "Alert colors", specimen: "BadgeAlert", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "badge", state: "palette", heading: "Palette colors", specimen: "BadgePalette", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "avatar", state: "sizes", heading: "Sizes", specimen: "AvatarSizes", real: "> div", ours: "[data-specimen]" }),
    example({ slug: "separator", page: "divider", specimen: "Separator", real: item("divider-line"), ours: ".ui-separator" }),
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
    ...every({ slug: "number-field", page: "number-input", specimen: "NumberField", real: item("number-input-group"), ours: ".ui-number-field-group", control: { real: item("number-input-control"), ours: ".ui-number-field-input" } }),
    example({ slug: "otp-field", page: "otp-input", specimen: "OtpField", real: item("otp-input-group"), ours: ".ui-otp-field" }),
    example({ slug: "otp-field", state: "focus-visible", page: "otp-input", specimen: "OtpField", real: item("otp-input-slot"), ours: ".ui-otp-field-input >> nth=0", act: (selector) => [uncaret, ...focus(selector)], control: { real: item("otp-input-slot"), ours: ".ui-otp-field input" } }),
    ...every({ slug: "select", specimen: "Select", real: item("select-trigger"), ours: ".ui-select-trigger" }),
    example({ slug: "select", state: "open", specimen: "Select", real: item("select-popup"), ours: ".ui-select-popup", act: choose, opener: { real: item("select-trigger"), ours: ".ui-select-trigger" } }),
    ...every({ slug: "combobox", specimen: "Combobox", real: item("combobox-input-group"), ours: ".ui-combobox-field", control: { real: item("combobox-input"), ours: ".ui-combobox-input" } }),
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
    example({ slug: "dialog", state: "open", specimen: "Dialog", real: item("dialog-popup"), ours: ".ui-dialog-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "alert-dialog", state: "open", specimen: "AlertDialog", real: item("alert-dialog-popup"), ours: ".ui-alert-dialog-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "drawer", state: "open", specimen: "Drawer", real: item("drawer-popup"), ours: ".ui-drawer-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "popover", state: "open", specimen: "Popover", real: item("popover-popup"), ours: ".ui-popover-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "tooltip", state: "open", specimen: "Tooltip", real: "[data-component-item=tooltip-popup][data-open]", ours: ".ui-tooltip-popup", act: reveal, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "menu", state: "open", heading: "Icons and shortcuts", specimen: "Menu", real: item("menu-popup"), ours: ".ui-menu-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "menu", state: "checkbox", heading: "Checkbox items", specimen: "MenuCheckbox", real: item("menu-popup"), ours: ".ui-menu-popup", act: open, opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "menu", state: "highlighted", heading: "Icons and shortcuts", specimen: "Menu", real: item("menu-item", 1), ours: ".ui-menu-item >> nth=1", act: (selector) => [{ click: selector }, { wait: 600 }, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }], opener: { real: "button", ours: ".ui-button" } }),
    // Mentha keeps room for a shortcut with a spacer after the label, not with padding.
    ...["open", "highlighted"].map(
      (state): Target => ({
        slug: "context-menu",
        state,
        reference: { url: `${mentha}/context-menu`, setup: [hairline, stage, ...rightClick("main figure [data-component-item=context-menu-trigger]", state)] },
        replica: { url: "/fixture/context-menu?specimen=ContextMenu", setup: rightClick(".ui-context-menu-trigger", state) },
        parts: [
          state === "open"
            ? { name: "Popup", reference: item("context-menu-popup"), replica: ".ui-context-menu-popup" }
            : { name: "Item", reference: item("context-menu-item", 1), replica: ".ui-menu-item >> nth=1", ignore: ["padding-right"] },
        ],
      }),
    ),
    example({ slug: "toast", state: "open", heading: "With an action", specimen: "Toast", real: item("toast-card"), ours: ".ui-toast", ignore: moving, act: (selector) => [{ click: selector }, { wait: 900 }], opener: { real: "button", ours: ".ui-button" } }),
    example({ slug: "scroll-area", specimen: "ScrollArea", real: item("scroll-area"), ours: ".ui-scroll-area", act: point }),
    {
      slug: "form",
      state: "rest",
      reference: { url: login, setup: blur },
      replica: { url: "/fixture/form?specimen=LoginForm" },
      parts: [{ name: "Form", reference: `form:has(${email})`, replica: ".ui-form" }],
    },
  ],
} satisfies StyleTargets;
