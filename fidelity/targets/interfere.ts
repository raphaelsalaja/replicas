import type { Step, StyleTargets } from "../lib/types.ts";

const site = "https://design.interfere.com";
const button = (variant: string, text: string) => `main button[data-variant="${variant}"]:has(> span:text-is("${text}"))`;
const badge = (text: string) => `main span:has(> span:text-is("${text}"))`;
const tabsList = "main [data-slot=tabs-list]";
const ring = ["box-shadow"];
const padded = ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"];
const away: Step = { mouse: [1270, 710] };
const docked = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "top", "right", "bottom", "left"];
const keyboard = (selector: string): Step[] => [{ tabTo: selector }, { wait: 300 }];
const pointer = (selector: string): Step[] => [{ click: selector }, away, { wait: 300 }];
const page = (slug: string, ...setup: Step[]) => ({ url: `${site}/${slug}`, setup: [{ goto: `${site}/${slug}` }, { wait: 600 }, ...setup] });
const primary = button("primary", "Primary");
const inputGroup = "main [data-slot=input-group][data-size=md]";
const box = (label: string) => `main [role=checkbox][aria-labelledby=${label}-label]`;
const radio = (label: string) => `main [role=radio][aria-labelledby=${label}-label]`;
const textarea = 'main textarea[placeholder="Medium"] >> nth=0';
const select = "main [data-slot=select-trigger] >> nth=0";
const freeze: Step = { evaluate: "document.getAnimations().filter((animation) => animation.timeline === document.timeline).forEach((animation) => { animation.pause(); animation.currentTime = 0; })" };
const menuTrigger = "main [data-slot=menu-trigger] >> nth=0";
const openMenu: Step[] = [{ click: menuTrigger }, { waitFor: "[role=menu]" }, { wait: 600 }, away, { wait: 200 }];
const openReplicaMenu: Step[] = [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, away, { wait: 200 }];

export default {
  style: "interfere",
  source: "Interfere design system",
  platform: "web",
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "primary",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Primary" },
      parts: [{ name: "Button", reference: button("primary", "Primary"), replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Primary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: button("primary", "Primary"), replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Secondary" },
      parts: [{ name: "Button", reference: button("secondary", "Secondary"), replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: `${site}/button` },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Secondary" },
      force: ["hover"],
      parts: [{ name: "Button", reference: button("secondary", "Secondary"), replica: ".ui-button" }],
    },
    {
      slug: "badge",
      state: "default",
      reference: { url: `${site}/badge` },
      replica: { url: "/fixture/badge?children=Default" },
      parts: [{ name: "Badge", reference: badge("Default"), replica: ".ui-badge" }],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: `${site}/switch` },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: "#notifications", replica: ".ui-switch" },
        { name: "Thumb", reference: "#notifications > [data-slot=switch-thumb]", replica: ".ui-switch-thumb", ignore: ring },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: `${site}/switch` },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: "#marketing", replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: "#marketing > [data-slot=switch-thumb]", replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: ring },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: `${site}/tabs` },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: tabsList, replica: ".ui-tabs-list" },
        { name: "Indicator", reference: `${tabsList} > [data-slot=tabs-indicator]::after`, replica: ".ui-tabs-tab[data-selected]::after" },
        { name: "Tab", reference: `${tabsList} > [role=tab]:not([data-active])`, replica: ".ui-tabs-tab:not([data-selected])" },
      ],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${site}/input` },
      replica: { url: "/fixture/input?size=md&placeholder=Medium" },
      parts: [{ name: "Input", reference: "main [data-slot=input-group][data-size=md]", replica: ".ui-input" }],
    },
    {
      slug: "card",
      state: "subtle",
      reference: { url: `${site}/card` },
      replica: { url: "/fixture/card" },
      parts: [{ name: "Card", reference: "main [data-slot=card]", replica: ".ui-card", ignore: padded }],
    },
    {
      slug: "button",
      state: "primary-focus-visible",
      reference: page("button", ...keyboard(primary)),
      replica: { url: "/fixture/button?variant=primary&size=md&children=Primary", setup: keyboard(".ui-button") },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-focus-pointer",
      reference: page("button", ...pointer(primary)),
      replica: { url: "/fixture/button?variant=primary&size=md&children=Primary", setup: pointer(".ui-button") },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: page("input", ...keyboard(`${inputGroup} input`)),
      replica: { url: "/fixture/input?size=md&placeholder=Medium", setup: keyboard(".ui-input") },
      parts: [{ name: "Input", reference: inputGroup, replica: ".ui-input" }],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: page("switch", ...keyboard("#notifications")),
      replica: { url: "/fixture/switch", setup: keyboard(".ui-switch") },
      parts: [{ name: "Track", reference: "#notifications", replica: ".ui-switch" }],
    },
    {
      slug: "switch",
      state: "focus-pointer",
      reference: page("switch", ...pointer("#notifications")),
      replica: { url: "/fixture/switch", setup: pointer(".ui-switch") },
      parts: [{ name: "Track", reference: "#notifications", replica: ".ui-switch" }],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: page("tabs", ...keyboard(`${tabsList} > [role=tab][data-active]`)),
      replica: { url: "/fixture/tabs", setup: keyboard(".ui-tabs-tab[data-selected]") },
      parts: [{ name: "Tab", reference: `${tabsList} > [role=tab][data-active]`, replica: ".ui-tabs-tab[data-selected]", ignore: ["background-color"] }],
    },
    {
      slug: "checkbox",
      state: "unchecked",
      reference: page("checkbox", away),
      replica: { url: "/fixture/checkbox", setup: [away] },
      parts: [{ name: "Box", reference: box("unchecked"), replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "unchecked-hover",
      reference: page("checkbox", { hover: box("unchecked") }, { wait: 300 }),
      replica: { url: "/fixture/checkbox", setup: [{ hover: ".ui-checkbox" }, { wait: 300 }] },
      parts: [{ name: "Box", reference: box("unchecked"), replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "checked",
      reference: page("checkbox", away),
      replica: { url: "/fixture/checkbox?defaultChecked=true", setup: [away] },
      parts: [
        { name: "Box", reference: box("checked"), replica: ".ui-checkbox" },
        { name: "Indicator", reference: `${box("checked")} > span`, replica: ".ui-checkbox-indicator" },
      ],
    },
    {
      slug: "checkbox",
      state: "unchecked-focus-visible",
      reference: page("checkbox", ...keyboard(box("unchecked"))),
      replica: { url: "/fixture/checkbox", setup: keyboard(".ui-checkbox") },
      parts: [{ name: "Box", reference: box("unchecked"), replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "focus-pointer",
      reference: page("checkbox", ...pointer(box("unchecked"))),
      replica: { url: "/fixture/checkbox", setup: pointer(".ui-checkbox") },
      parts: [{ name: "Box", reference: box("unchecked"), replica: ".ui-checkbox" }],
    },
    {
      slug: "radio-group",
      state: "rest",
      reference: page("radio-group", away),
      replica: { url: "/fixture/radio-group", setup: [away] },
      parts: [
        { name: "Checked", reference: `${radio("selected")} [data-slot=radio-group-indicator] > span > div:nth-child(2)`, replica: ".ui-radio-group-item[data-checked]" },
        { name: "Indicator", reference: `${radio("selected")} [data-slot=radio-group-indicator] > span > div:first-child`, replica: ".ui-radio-group-indicator" },
        { name: "Unchecked", reference: `${radio("unselected")} > div`, replica: ".ui-radio-group-item:not([data-checked])" },
      ],
    },
    {
      slug: "radio-group",
      state: "focus-visible",
      reference: page("radio-group", ...keyboard(radio("selected"))),
      replica: { url: "/fixture/radio-group", setup: keyboard(".ui-radio-group-item[data-checked]") },
      parts: [{ name: "Checked", reference: radio("selected"), replica: ".ui-radio-group-item[data-checked]", ignore: ["background-color", "transition"] }],
    },
    {
      slug: "textarea",
      state: "rest",
      reference: page("textarea", away),
      replica: { url: "/fixture/textarea?placeholder=Medium", setup: [away] },
      parts: [{ name: "Textarea", reference: textarea, replica: ".ui-textarea", ignore: ["height"] }],
    },
    {
      slug: "textarea",
      state: "focus-visible",
      reference: page("textarea", ...keyboard(textarea)),
      replica: { url: "/fixture/textarea?placeholder=Medium", setup: keyboard(".ui-textarea") },
      parts: [{ name: "Textarea", reference: textarea, replica: ".ui-textarea", ignore: ["height"] }],
    },
    {
      slug: "select",
      state: "rest",
      reference: page("select", away),
      replica: { url: "/fixture/select", setup: [away] },
      parts: [
        { name: "Trigger", reference: select, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${select} >> svg`, replica: ".ui-select-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "select",
      state: "hover",
      reference: page("select", { hover: select }, { wait: 300 }),
      replica: { url: "/fixture/select", setup: [{ hover: ".ui-select-trigger" }, { wait: 300 }] },
      parts: [
        { name: "Trigger", reference: select, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${select} >> svg`, replica: ".ui-select-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: page("select", ...keyboard(select)),
      replica: { url: "/fixture/select", setup: keyboard(".ui-select-trigger") },
      parts: [
        { name: "Trigger", reference: select, replica: ".ui-select-trigger" },
        { name: "Chevron", reference: `${select} >> svg`, replica: ".ui-select-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "menu",
      state: "open",
      reference: page("menu", ...openMenu),
      replica: { url: "/fixture/menu", setup: openReplicaMenu },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "Group", reference: "[role=menu] > [role=group] >> nth=0", replica: ".ui-menu-popup", ignore: ["height", "background-color", "box-shadow", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "transition", "transform", "opacity", "outline-width", "outline-style", "outline-color", "outline-offset"] },
        { name: "Item", reference: "[role=menu] [role=menuitem] >> nth=1", replica: ".ui-menu-item >> nth=1" },
      ],
    },
    {
      slug: "menu",
      state: "highlighted-focus-visible",
      reference: page("menu", ...openMenu, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }),
      replica: { url: "/fixture/menu", setup: [...openReplicaMenu, { press: "ArrowDown" }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [        { name: "Item", reference: "[role=menu] [role=menuitem][data-highlighted]", replica: ".ui-menu-item[data-highlighted]" }],
    },
    {
      slug: "table",
      state: "rest",
      reference: page("table"),
      replica: { url: "/fixture/table" },
      parts: [
        { name: "HeaderRow", reference: "main [data-slot=table-header] > tr", replica: ".ui-table-header > .ui-table-row" },
        { name: "Head", reference: "main [data-slot=table-head] >> nth=0", replica: ".ui-table-head >> nth=0" },
        { name: "Cell", reference: "main [data-slot=table-cell] >> nth=0", replica: ".ui-table-cell >> nth=0" },
      ],
    },
    {
      slug: "skeleton",
      state: "line",
      reference: page("skeleton", freeze),
      replica: { url: "/fixture/skeleton?variant=text&width=200px&height=16px", setup: [freeze] },
      parts: [{ name: "Line", reference: "main [data-slot=skeleton].h-4", replica: ".ui-skeleton" }],
    },
    {
      slug: "breadcrumbs",
      state: "rest",
      reference: page("breadcrumb"),
      replica: { url: "/fixture/breadcrumbs" },
      parts: [
        { name: "List", reference: "main [data-slot=breadcrumb-list] >> nth=0", replica: ".ui-breadcrumbs-list" },
        { name: "Link", reference: "main [data-slot=breadcrumb-link] >> nth=0", replica: ".ui-breadcrumbs-link >> nth=0" },
        { name: "Separator", reference: "main [data-slot=breadcrumb-separator] >> nth=0", replica: ".ui-breadcrumbs-separator >> nth=0" },
        { name: "Page", reference: "main [data-slot=breadcrumb-page] >> nth=0", replica: ".ui-breadcrumbs-page" },
      ],
    },
    {
      slug: "breadcrumbs",
      state: "link-hover",
      reference: page("breadcrumb"),
      replica: { url: "/fixture/breadcrumbs" },
      force: ["hover"],
      parts: [{ name: "Link", reference: "main [data-slot=breadcrumb-link] >> nth=0", replica: ".ui-breadcrumbs-link >> nth=0" }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: page("tooltip", { hover: "main [data-slot=tooltip-trigger]" }, { waitFor: "[data-slot=tooltip-content]" }, { wait: 600 }),
      replica: { url: "/fixture/tooltip", setup: [{ hover: ".ui-button" }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: "[data-slot=tooltip-content]", replica: ".ui-tooltip-popup" }],
    },
    {
      slug: "kbd",
      state: "rest",
      reference: page("kbd"),
      replica: { url: "/fixture/kbd?children=K" },
      parts: [{ name: "Kbd", reference: "main kbd >> nth=0", replica: ".ui-kbd" }],
    },
    {
      slug: "dialog",
      state: "open",
      reference: page("dialog", { click: "main [data-slot=dialog-trigger]" }, { waitFor: "[data-slot=dialog-content]" }, away, { wait: 600 }),
      replica: { url: "/fixture/dialog?label=invitation-sent", setup: [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, away, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "[data-slot=dialog-content]", replica: ".ui-dialog-popup", ignore: ["height"] },
        { name: "Title", reference: "[data-slot=dialog-title]", replica: ".ui-dialog-title" },
        { name: "Backdrop", reference: "[data-slot=dialog-overlay]", replica: ".ui-dialog-backdrop" },
      ],
    },
    {
      slug: "combobox",
      state: "rest",
      reference: page("combobox", away),
      replica: { url: "/fixture/combobox", setup: [away] },
      parts: [
        { name: "Trigger", reference: "main [data-slot=combobox-trigger] >> nth=0", replica: ".ui-combobox-trigger" },
        { name: "Chevron", reference: "main [data-slot=combobox-trigger] >> nth=0 >> svg", replica: ".ui-combobox-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "combobox",
      state: "hover",
      reference: page("combobox", { hover: "main [data-slot=combobox-trigger] >> nth=0" }, { wait: 300 }),
      replica: { url: "/fixture/combobox", setup: [{ hover: ".ui-combobox-trigger" }, { wait: 300 }] },
      parts: [
        { name: "Trigger", reference: "main [data-slot=combobox-trigger] >> nth=0", replica: ".ui-combobox-trigger" },
        { name: "Chevron", reference: "main [data-slot=combobox-trigger] >> nth=0 >> svg", replica: ".ui-combobox-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "combobox",
      state: "focus-visible",
      reference: page("combobox", ...keyboard("main [data-slot=combobox-trigger] >> nth=0")),
      replica: { url: "/fixture/combobox", setup: keyboard(".ui-combobox-trigger") },
      parts: [
        { name: "Trigger", reference: "main [data-slot=combobox-trigger] >> nth=0", replica: ".ui-combobox-trigger" },
        { name: "Chevron", reference: "main [data-slot=combobox-trigger] >> nth=0 >> svg", replica: ".ui-combobox-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "label",
      state: "rest",
      reference: page("label"),
      replica: { url: "/fixture/label?children=Accept%20terms%20and%20conditions" },
      parts: [{ name: "Label", reference: "main [data-slot=label] >> nth=0", replica: ".ui-label" }],
    },
    {
      slug: "accordion",
      state: "rest",
      reference: page("accordion", away),
      replica: { url: "/fixture/accordion", setup: [away] },
      parts: [{ name: "Trigger", reference: "main [data-slot=accordion-trigger] >> nth=0", replica: ".ui-accordion-trigger >> nth=0" }],
    },
    {
      slug: "accordion",
      state: "focus-visible",
      reference: page("accordion", ...keyboard("main [data-slot=accordion-trigger] >> nth=0")),
      replica: { url: "/fixture/accordion", setup: keyboard(".ui-accordion-trigger >> nth=0") },
      parts: [{ name: "Trigger", reference: "main [data-slot=accordion-trigger] >> nth=0", replica: ".ui-accordion-trigger >> nth=0" }],
    },
    {
      slug: "separator",
      state: "horizontal",
      reference: page("divider"),
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Separator", reference: "main [role=separator] >> nth=0", replica: ".ui-separator" }],
    },
    {
      slug: "avatar",
      state: "fallback",
      reference: page("avatar"),
      replica: { url: "/fixture/avatar?size=xl" },
      parts: [
        { name: "Avatar", reference: "main [data-slot=avatar] >> nth=0", replica: ".ui-avatar" },
        { name: "Fallback", reference: "main [data-slot=avatar-fallback] >> nth=0", replica: ".ui-avatar-fallback" },
      ],
    },
    {
      slug: "popover",
      state: "open",
      reference: page("popover", { click: "main [data-slot=popover-trigger]" }, { waitFor: "[data-slot=popover-content]" }, away, { wait: 600 }),
      replica: { url: "/fixture/popover", setup: [{ click: ".ui-button" }, { waitFor: ".ui-popover-popup" }, away, { wait: 600 }] },
      parts: [{ name: "Popup", reference: "[data-slot=popover-content]", replica: ".ui-popover-popup", ignore: ["width", "height", "padding-top", "padding-right", "padding-bottom", "padding-left"] }],
    },
    {
      slug: "spinner",
      state: "rest",
      reference: page("spinner"),
      replica: { url: "/fixture/spinner?size=16" },
      parts: [{ name: "Spinner", reference: "main .ld-classic >> nth=1", replica: ".ui-spinner", compareWidth: true, ignore: ["background-image"] }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: page("command", { click: "main section >> nth=0 >> button >> nth=0" }, { waitFor: "[data-slot=command-dialog-frame]" }, away, { wait: 600 }),
      replica: { url: "/fixture/command-palette", setup: [{ click: ".ui-button" }, { waitFor: ".ui-command-palette" }, { press: "ArrowDown" }, away, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "[data-slot=command-dialog-frame]", replica: ".ui-command-palette", ignore: ["height", "transition"] },
        { name: "Backdrop", reference: "[data-slot=dialog-overlay]", replica: ".ui-command-palette-backdrop" },
        { name: "Input", reference: "[data-slot=command-input]", replica: ".ui-command-palette-input" },
        { name: "Group Label", reference: "[cmdk-group-heading] >> nth=0", replica: ".ui-command-palette-group-label >> nth=0" },
        { name: "Highlighted Item", reference: "[data-slot=command-item] >> nth=0", replica: ".ui-command-palette-item[data-highlighted]" },
        { name: "Item", reference: "[data-slot=command-item] >> nth=1", replica: ".ui-command-palette-item:not([data-highlighted]) >> nth=0" },
      ],
    },
    {
      slug: "drawer",
      state: "open",
      reference: page("drawer", { click: "main [data-slot=drawer-trigger] >> nth=0" }, { waitFor: "[data-slot=drawer-content]" }, away, { wait: 800 }),
      replica: { url: "/fixture/drawer", setup: [{ click: ".ui-button" }, { waitFor: ".ui-drawer-popup" }, away, { wait: 800 }] },
      parts: [
        { name: "Popup", reference: "[data-slot=drawer-content]", replica: ".ui-drawer-popup", ignore: ["height", ...docked] },
        { name: "Backdrop", reference: "[data-slot=drawer-overlay]", replica: ".ui-drawer-backdrop" },
        { name: "Title", reference: "[data-slot=drawer-title]", replica: ".ui-drawer-title" },
      ],
    },
    {
      slug: "toast",
      state: "open",
      reference: page("toast", { click: 'main button:has-text("Trigger Toast") >> nth=0' }, { waitFor: "[data-sonner-toast]" }, away, { wait: 800 }),
      replica: { url: "/fixture/toast", setup: [{ click: ".ui-button" }, { waitFor: ".ui-toast" }, away, { wait: 800 }] },
      parts: [{ name: "Toast", reference: "[data-sonner-toast]", replica: ".ui-toast", ignore: ["height", "transform", "padding-top", "padding-right", "padding-bottom", "padding-left"] }],
    },
    {
      slug: "otp-field",
      state: "rest",
      reference: page("input-otp"),
      replica: { url: "/fixture/otp-field" },
      parts: [{ name: "Slot", reference: "main [data-slot=input-otp-slot] >> nth=0", replica: ".ui-otp-field-input >> nth=0", compareWidth: true }],
    },
    {
      slug: "otp-field",
      state: "focus-visible",
      reference: page("input-otp", { tabTo: "main [data-slot=input-otp] >> nth=0" }, { wait: 300 }),
      replica: { url: "/fixture/otp-field", setup: keyboard(".ui-otp-field-input >> nth=0") },
      parts: [{ name: "Slot", reference: "main [data-slot=input-otp-slot] >> nth=0", replica: ".ui-otp-field-input >> nth=0", compareWidth: true }],
    },
    {
      slug: "scroll-area",
      state: "rest",
      reference: page("scroll-area"),
      replica: { url: "/fixture/scroll-area" },
      parts: [
        { name: "Scrollbar", reference: "main [data-slot=scroll-area-scrollbar] >> nth=0", replica: ".ui-scroll-area-scrollbar >> nth=0", compareWidth: true, ignore: ["height"] },
        { name: "Thumb", reference: "main [data-slot=scroll-area-thumb] >> nth=0", replica: ".ui-scroll-area-thumb >> nth=0", compareWidth: true, ignore: ["height"] },
      ],
    },
    {
      slug: "text",
      state: "rest",
      reference: page("text"),
      replica: { url: "/fixture/text?variant=body-base&children=Base%20body%20text" },
      parts: [{ name: "Text", reference: "main p.text-body-base >> nth=0", replica: ".ui-text" }],
    },
  ],
} satisfies StyleTargets;
