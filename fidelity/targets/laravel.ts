import type { Step, StyleTargets } from "../lib/types.ts";

const site = "https://cloud.laravel.com";
const overview = `${site}/$LARAVEL_ORG`;
const org = (page: string) => `${site}/org/$LARAVEL_ORG/${page}`;
const general = org("settings/general");
const usage = org("usage");
const secrets = org("settings/secrets");
const databases = org("resources/databases");

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const handle = process.env.LARAVEL_ORG ?? "";
const words = handle.split("-").filter(Boolean).map(escape);
const title = words.map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
const mask: Step = {
  evaluate: `(() => {
    const swaps = [
      ${title ? `[new RegExp(${JSON.stringify(title)}, "g"), "Acme Studio"],` : ""}
      ${words.length ? `[new RegExp(${JSON.stringify(words.join("[\\s-]?"))}, "gi"), "acme"],` : ""}
      [/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g, "you@example.com"],
    ];
    const swap = (value) => swaps.reduce((text, [from, to]) => text.replace(from, to), value);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = swap(node.nodeValue);
      if (text !== node.nodeValue) node.nodeValue = text;
    }
    for (const field of document.querySelectorAll("input, textarea")) {
      const value = swap(field.value);
      if (value !== field.value) field.value = value;
    }
    for (const el of document.querySelectorAll("[data-slot=avatar] text, [data-test=user-avatar] text")) {
      if (el.textContent.trim().length === 1) el.textContent = "A";
    }
  })()`,
};
const masked = (...steps: Step[]): Step[] => [...steps, mask];
const light = ["light"] as const;
const inherited = ["color", "font-size", "font-weight", "line-height"];

const tabs = "nav[data-slot=tabs]";
const nameFrame = "form span[data-slot=control] > div";
const nameInput = "form input[required]";
const upload = "form button:has-text('Upload file')";
const deleteOrg = "main button.text-danger";
const period = "main button[role=combobox]";
const profile = 'button:has(span:text("Open profile menu"))';
// Cloud keeps a "Get started" checklist open as a dialog too, so the one a click opens is told apart by its title.
const slideover = "[role=dialog][aria-labelledby]";
const newSecret = "main button:has-text('New secret')";
const newCluster = "main a:has-text('New database cluster'), main button:has-text('New database cluster')";
const generalCard = "form > div.rounded-xl";
const field = `${generalCard} [data-slot=field]`;
const create = org("applications/create");
const timestamp = "main time >> nth=0";
const hoverCard = "[data-radix-popper-content-wrapper] > div[data-side]";
const hashed = ["color", "background-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color"];

export default {
  style: "laravel",
  source: "Laravel Cloud dashboard, logged in",
  platform: "web",
  auth: true,
  login: "https://cloud.laravel.com/login",
  env: ["LARAVEL_ORG"],
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "black",
      themes: [...light],
      reference: { url: overview, setup: masked() },
      replica: { url: "/fixture/button?specimen=NewApplicationButton" },
      parts: [{ name: "Button", reference: "main .text-center a", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "white",
      themes: [...light],
      reference: { url: general, setup: masked() },
      replica: { url: "/fixture/button?variant=white&children=Upload%20file" },
      parts: [{ name: "Button", reference: upload, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "white-hover",
      themes: [...light],
      reference: { url: general, setup: masked() },
      replica: { url: "/fixture/button?variant=white&children=Upload%20file" },
      force: ["hover"],
      parts: [{ name: "Button", reference: upload, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "white-focus-visible",
      themes: [...light],
      reference: { url: general, setup: masked({ tabTo: upload }, { wait: 300 }) },
      replica: { url: "/fixture/button?variant=white&children=Upload%20file", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: upload, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "danger-outline",
      themes: [...light],
      reference: { url: general, setup: masked() },
      replica: { url: "/fixture/button?specimen=DeleteOrganizationButton" },
      parts: [{ name: "Button", reference: deleteOrg, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "danger-outline-hover",
      themes: [...light],
      reference: { url: general, setup: masked() },
      replica: { url: "/fixture/button?specimen=DeleteOrganizationButton" },
      force: ["hover"],
      parts: [{ name: "Button", reference: deleteOrg, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "black-large",
      themes: [...light],
      reference: { url: secrets, setup: masked({ click: newSecret }, { waitFor: slideover }, { wait: 800 }) },
      replica: { url: "/fixture/button?variant=black&size=large&children=Create" },
      parts: [{ name: "Button", reference: `${slideover} [data-slot=actions] button:has-text('Create'):not(:has-text('more'))`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "white-large",
      themes: [...light],
      reference: { url: secrets, setup: masked({ click: newSecret }, { waitFor: slideover }, { wait: 800 }) },
      replica: { url: "/fixture/button?variant=white&size=large&children=Cancel" },
      parts: [{ name: "Button", reference: `${slideover} [data-slot=actions] button:has-text('Cancel')`, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      themes: [...light],
      reference: { url: general, setup: masked() },
      replica: { url: "/fixture/input?defaultValue=Acme%20Studio" },
      parts: [
        // Cloud paints the field's fill and drop shadow on a layer under this frame, so the frame has neither. The settings
        // section compares the field with both layers joined, shadow included.
        { name: "Frame", reference: nameFrame, replica: ".ui-input", ignore: ["background-color", "box-shadow", "padding-top", "padding-right", "padding-bottom", "padding-left", ...inherited] },
        { name: "Text", reference: nameInput, replica: ".ui-input", ignore: ["height", "border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius", "border-top-width", "border-right-width", "border-bottom-width", "border-left-width", "border-top-style", "border-right-style", "border-bottom-style", "border-left-style", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "background-color", "box-shadow", "outline-color", "outline-style", "outline-width", "outline-offset"] },
      ],
    },
    {
      slug: "input",
      state: "focus",
      themes: [...light],
      reference: { url: general, setup: masked({ focus: nameInput }, { wait: 300 }) },
      replica: { url: "/fixture/input?defaultValue=Acme%20Studio", setup: [{ focus: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Frame", reference: nameFrame, replica: ".ui-input", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "outline-color", "outline-style", "outline-width", "outline-offset", ...inherited] }],
    },
    {
      slug: "select",
      state: "rest",
      themes: [...light],
      reference: { url: usage, setup: masked() },
      replica: { url: "/fixture/select?specimen=PeriodSelect" },
      parts: [
        // The chevron sits in a span beside the bordered box, inside the button.
        { name: "Trigger", reference: `${period} > div`, replica: ".ui-select-trigger", frame: { reference: period }, ignore: ["background-color"] },
        { name: "Chevron", reference: `${period} svg`, replica: ".ui-select-trigger::after", ignore: ["background-color", "color"] },
      ],
    },
    {
      slug: "select",
      state: "open",
      themes: [...light],
      reference: { url: usage, setup: masked({ click: period }, { waitFor: "[role=listbox]" }, { wait: 500 }, { mouse: [4, 4] }) },
      replica: { url: "/fixture/select?specimen=PeriodSelect", setup: [{ click: ".ui-select-trigger" }, { waitFor: ".ui-select-popup" }, { wait: 500 }, { mouse: [4, 4] }] },
      parts: [
        { name: "Popup", reference: "[data-radix-popper-content-wrapper] > div", replica: ".ui-select-popup", ignore: ["height"] },
        { name: "Item", reference: "[role=option][data-state=unchecked]:not([data-highlighted])", replica: ".ui-select-item:not([data-selected], [data-highlighted])" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 500 }, { click: period }],
        replica: [{ press: "Escape" }, { wait: 500 }, { click: ".ui-select-trigger" }],
      },
    },
    {
      slug: "tabs",
      state: "rest",
      themes: [...light],
      reference: { url: overview, setup: masked() },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: `${tabs} a[aria-current=page]`, replica: ".ui-tabs-tab[data-selected]", ignore: ["padding-bottom"] },
        { name: "Tab", reference: `${tabs} a:not([aria-current])`, replica: ".ui-tabs-tab:not([data-selected])", ignore: ["padding-bottom"] },
        { name: "Indicator", reference: `${tabs} > span[aria-hidden]`, replica: ".ui-tabs-indicator", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "disabled",
      themes: [...light],
      reference: { url: general, setup: masked() },
      replica: { url: "/fixture/switch?disabled=true" },
      parts: [
        { name: "Track", reference: "form button[role=switch]", replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: "form button[role=switch] > span", replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "on",
      themes: [...light],
      reference: { url: secrets, setup: masked({ click: newSecret }, { waitFor: slideover }, { wait: 800 }) },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${slideover} button[role=switch]`, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${slideover} button[role=switch] > span`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "menu",
      state: "open",
      themes: [...light],
      reference: { url: overview, setup: masked({ click: profile }, { waitFor: "[role=menu]" }, { wait: 500 }, { mouse: [4, 4] }) },
      replica: { url: "/fixture/menu?specimen=ProfileMenu", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 500 }, { mouse: [4, 4] }] },
      parts: [
        { name: "Popup", reference: "[role=menu]", replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap"] },
        { name: "Item", reference: "[role=menu] [role=menuitem]:not([data-highlighted])", replica: ".ui-menu-item:not([data-highlighted])" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 500 }, { click: profile }],
        replica: [{ press: "Escape" }, { wait: 500 }, { click: "text=Account" }],
      },
    },
    {
      // The only dialog Cloud opens on a free plan is an upgrade prompt around its own illustration, which isn't ours to copy.
      slug: "dialog",
      state: "open",
      themes: [...light],
      reference: { url: databases, setup: masked({ click: newCluster }, { waitFor: slideover }, { wait: 1000 }) },
      replica: { setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }] },
      parts: [
        { name: "Frame", reference: `${slideover} > div`, replica: ".ui-dialog-popup", ignore: ["marks", "height", ...inherited] },
        { name: "Surface", reference: `${slideover} > div > div`, replica: ".ui-dialog-popup::before", ignore: ["height", "background-color", ...inherited] },
      ],
    },
    {
      slug: "avatar",
      state: "user",
      themes: [...light],
      reference: { url: overview, setup: masked() },
      replica: { url: "/fixture/avatar?specimen=UserAvatar" },
      parts: [{ name: "Avatar", reference: "[data-test=user-avatar]", replica: ".ui-avatar", compareWidth: true }],
    },
    {
      slug: "avatar",
      state: "organization",
      themes: [...light],
      reference: { url: overview, setup: masked() },
      replica: { url: "/fixture/avatar?specimen=OrganizationAvatar" },
      parts: [{ name: "Avatar", reference: "nav a span[data-slot=avatar] >> nth=0", replica: ".ui-avatar", compareWidth: true, ignore: hashed }],
    },
    {
      slug: "drawer",
      state: "open",
      themes: [...light],
      reference: { url: secrets, setup: masked({ click: newSecret }, { waitFor: slideover }, { wait: 1200 }) },
      replica: { url: "/fixture/drawer?specimen=NewSecretDrawer", setup: [{ click: "text=New secret" }, { waitFor: ".ui-drawer-popup" }, { wait: 1200 }] },
      parts: [{ name: "Popup", reference: slideover, replica: ".ui-drawer-popup", ignore: ["height", "display", "flex-direction", "row-gap", "column-gap", ...inherited] }],
    },
    {
      slug: "preview-card",
      state: "open",
      themes: [...light],
      reference: { url: create, setup: masked({ waitFor: timestamp }, { hover: timestamp }, { waitFor: hoverCard }, { wait: 800 }) },
      replica: { url: "/fixture/preview-card?specimen=TimestampPreviewCard", setup: [{ hover: ".ui-preview-card-trigger" }, { waitFor: ".ui-preview-card-popup" }, { wait: 800 }] },
      parts: [{ name: "Popup", reference: hoverCard, replica: ".ui-preview-card-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", "display", "flex-direction"] }],
    },
    {
      slug: "popover",
      state: "open",
      themes: [...light],
      reference: { url: create, setup: masked({ waitFor: timestamp }, { hover: timestamp }, { waitFor: hoverCard }, { wait: 800 }) },
      replica: { url: "/fixture/popover?specimen=TimestampPopover", setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 800 }] },
      parts: [{ name: "Popup", reference: hoverCard, replica: ".ui-popover-popup", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", "display", "flex-direction"] }],
    },
    {
      slug: "field",
      state: "rest",
      themes: [...light],
      reference: { url: general, setup: masked({ waitFor: field }) },
      parts: [{ name: "Description", reference: `${field} p[data-slot=description] >> nth=0`, replica: ".ui-field-description >> nth=0", ignore: ["height"] }],
    },
  ],
} satisfies StyleTargets;
