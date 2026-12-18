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
const palette = "[role=dialog]:has([cmdk-root])";
const secretValue = `${slideover} textarea:not([aria-hidden])`;
const secretFrame = `${slideover} div:has(> textarea:not([aria-hidden]))`;
const frameOnly = ["height", "border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius", "border-top-width", "border-right-width", "border-bottom-width", "border-left-width", "border-top-style", "border-right-style", "border-bottom-style", "border-left-style", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "background-color", "box-shadow", "outline-color", "outline-style", "outline-width", "outline-offset"];
const spec = (value: object) => encodeURIComponent(JSON.stringify(value));
const generalCard = "form > div.rounded-xl";
const dangerCard = "div.rounded-xl:has(h3.text-danger)";
const field = `${generalCard} [data-slot=field]`;
const sideLink = (page: string) => `main a[href$='/settings/${page}']`;
const sections = [
  {
    title: "General",
    description: "General settings related to this organization.",
    rows: [
      { label: "Organization name", hint: "The name used to identify your organization.", control: { type: "input", value: "Acme Studio" } },
      { label: "Organization avatar", hint: "Add an image to identify your organization.", control: { type: "button", label: "Upload file", variant: "white" } },
      { label: "Enforce two-factor authentication", hint: "Require two-factor authentication to access Acme Studio.", control: { type: "switch" } },
      { label: "Enable single sign-on", hint: "Single sign-on is available as a paid upgrade.", control: { type: "button", label: "Contact support", variant: "white" } },
    ],
  },
  {
    title: "Danger",
    description: "Destructive settings that cannot be undone.",
    variant: "danger",
    rows: [
      {
        label: "Delete organization",
        hint: "Deleting your organization permanently deletes all of its applications, environments, and resources.",
        control: { type: "button", label: "Delete organization", variant: "danger-outline" },
      },
    ],
  },
];
const layoutPage = `/fixture/settings-layout?spec=${spec({
  height: 600,
  nav: [
    {
      label: "Settings",
      items: ["General", "Access", "Secrets", "Notifications", "Integrations", "API tokens", "Billing", "Invoices"].map((label) => ({ label, active: label === "General" })),
    },
  ],
  sections,
})}`;
const layoutItem = (label: string) => `.ui-settings-layout-nav-item:text-is("${label}")`;
const create = org("applications/create");
const mcp = `${site}/mcp`;
const timestamp = "main time >> nth=0";
const hoverCard = "[data-radix-popper-content-wrapper] > div[data-side]";
const terminalBlock = "div.overflow-clip.rounded-lg.border.border-weak.bg-weak >> nth=0";
const emptyState = "main .text-center.gap-5";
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
      slug: "settings",
      state: "general",
      themes: [...light],
      reference: { url: general, setup: masked({ waitFor: field }) },
      replica: { url: "/fixture/settings?specimen=GeneralSettings" },
      parts: [
        { name: "Section", reference: generalCard, replica: ".ui-settings-section >> nth=0", ignore: ["height"] },
        { name: "Header", reference: `${generalCard} [data-slot=header]`, replica: ".ui-settings-header >> nth=0", ignore: ["height"] },
        { name: "Section title", reference: `${generalCard} [data-slot=header] h3`, replica: ".ui-settings-title >> nth=0" },
        { name: "Description", reference: `${generalCard} [data-slot=header] p`, replica: ".ui-settings-description >> nth=0" },
        { name: "Group", reference: `${generalCard} [data-slot=content]`, replica: ".ui-settings-group >> nth=0", ignore: ["height"] },
        { name: "Row", reference: `${field} >> nth=0`, replica: ".ui-settings-row >> nth=0", ignore: ["height"] },
        { name: "Last row", reference: `${field}:last-child`, replica: ".ui-settings-group >> nth=0 >> .ui-settings-row:last-child", ignore: ["height"] },
        { name: "Text", reference: `${field} >> nth=0 >> xpath=./div[1]`, replica: ".ui-settings-text >> nth=0", ignore: ["height"] },
        { name: "Label", reference: `${field} label >> nth=0`, replica: ".ui-settings-label >> nth=0", ignore: ["height"] },
        { name: "Hint", reference: `${field} p >> nth=0`, replica: ".ui-settings-hint >> nth=0" },
        { name: "Danger title", reference: `${dangerCard} h3`, replica: ".ui-settings-section >> nth=1 >> .ui-settings-title" },
        { name: "Danger button", reference: deleteOrg, replica: ".ui-settings-section >> nth=1 >> .ui-button" },
      ],
    },
    {
      slug: "settings-layout",
      state: "general",
      themes: [...light],
      reference: { url: general, setup: masked({ waitFor: field }) },
      replica: { url: layoutPage },
      parts: [
        { name: "Nav label", reference: "main h2:text-is('Settings')", replica: ".ui-settings-layout-nav-label" },
        { name: "Nav item", reference: sideLink("members"), replica: layoutItem("Access") },
        { name: "Last item", reference: sideLink("invoices"), replica: layoutItem("Invoices") },
        { name: "Active", reference: sideLink("general"), replica: layoutItem("General") },
        { name: "Content", reference: "main [data-slot=container]", replica: ".ui-settings-layout-content", ignore: ["height"] },
      ],
    },
    {
      slug: "settings-layout",
      state: "nav-hover",
      themes: [...light],
      reference: { url: general, setup: masked({ waitFor: field }, { hover: sideLink("members") }, { wait: 400 }) },
      replica: { url: layoutPage, setup: [{ hover: layoutItem("Access") }, { wait: 400 }] },
      parts: [{ name: "Nav item", reference: sideLink("members"), replica: layoutItem("Access") }],
    },
    {
      slug: "settings-layout",
      state: "nav-focus-visible",
      themes: [...light],
      reference: { url: general, setup: masked({ waitFor: field }, { tabTo: sideLink("members") }, { wait: 400 }) },
      replica: { url: layoutPage, setup: [{ tabTo: layoutItem("Access") }, { wait: 400 }] },
      parts: [{ name: "Nav item", reference: sideLink("members"), replica: layoutItem("Access") }],
    },
    {
      slug: "settings-layout",
      state: "nav-focus-pointer",
      themes: [...light],
      reference: { url: general, setup: masked({ waitFor: field }, { click: sideLink("general") }, { wait: 1500 }, { mouse: [900, 700] }, { wait: 300 }) },
      replica: { url: layoutPage, setup: [{ click: layoutItem("General") }, { wait: 300 }, { mouse: [900, 700] }, { wait: 300 }] },
      parts: [{ name: "Active", reference: sideLink("general"), replica: layoutItem("General") }],
    },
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
      slug: "textarea",
      state: "rest",
      themes: [...light],
      reference: { url: secrets, setup: masked({ click: newSecret }, { waitFor: slideover }, { wait: 800 }) },
      replica: { url: "/fixture/textarea?specimen=SecretTextarea" },
      parts: [
        // As on the input, the fill and drop shadow sit on a layer under this frame; the drawer compares them joined.
        { name: "Frame", reference: secretFrame, replica: ".ui-textarea", ignore: ["background-color", "box-shadow", "padding-top", "padding-right", "padding-bottom", "padding-left", "line-height", ...inherited] },
        { name: "Text", reference: secretValue, replica: ".ui-textarea", ignore: [...frameOnly, "font-family", "font-feature-settings"] },
      ],
    },
    {
      slug: "textarea",
      state: "focus-visible",
      themes: [...light],
      reference: { url: secrets, setup: masked({ click: newSecret }, { waitFor: slideover }, { wait: 800 }, { tabTo: secretValue }, { wait: 300 }) },
      replica: { url: "/fixture/textarea?specimen=SecretTextarea", setup: [{ tabTo: ".ui-textarea" }, { wait: 300 }] },
      parts: [{ name: "Frame", reference: secretFrame, replica: ".ui-textarea", ignore: ["background-color", "box-shadow", "padding-top", "padding-right", "padding-bottom", "padding-left", "line-height", ...inherited] }],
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
      slug: "card",
      state: "usage",
      themes: [...light],
      reference: { url: usage, setup: masked() },
      replica: { url: "/fixture/card?specimen=SpendCard" },
      parts: [{ name: "Card", reference: "main .rounded-lg.ring", replica: ".ui-card", ignore: ["height"] }],
    },
    {
      slug: "card",
      state: "section",
      themes: [...light],
      reference: { url: general, setup: masked() },
      replica: { url: "/fixture/card?specimen=GeneralCard" },
      parts: [{ name: "Card", reference: "form > div.rounded-xl", replica: ".ui-card", ignore: ["height"] }],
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
      slug: "command-palette",
      state: "open",
      themes: [...light],
      reference: { url: overview, setup: masked({ press: "ControlOrMeta+k" }, { waitFor: "[cmdk-input]" }, { wait: 500 }, { mouse: [4, 4] }) },
      replica: { url: "/fixture/command-palette?specimen=CommandPalette", setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette-input" }, { wait: 500 }, { mouse: [4, 4] }] },
      parts: [
        { name: "Popup", reference: `${palette} > div`, replica: ".ui-command-palette", compareWidth: true, ignore: ["height"] },
        { name: "Surface", reference: `${palette} > div > div`, replica: ".ui-command-palette::before", ignore: ["height", "background-color"] },
        { name: "Body", reference: `${palette} > div > div > div`, replica: ".ui-command-palette::before", ignore: ["height", "box-shadow"] },
        { name: "Input", reference: "[cmdk-input]", replica: ".ui-command-palette-input" },
        { name: "Heading", reference: "[cmdk-group-heading]", replica: ".ui-command-palette-group-label" },
        { name: "Item", reference: "[cmdk-item][data-selected=false]", replica: ".ui-command-palette-item:not([data-highlighted])" },
        { name: "Highlighted", reference: "[cmdk-item][data-selected=true]", replica: ".ui-command-palette-item[data-highlighted]" },
      ],
    },
    {
      slug: "dialog",
      state: "open",
      themes: [...light],
      reference: { url: databases, setup: masked({ click: newCluster }, { waitFor: slideover }, { wait: 1000 }) },
      replica: { setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }] },
      parts: [
        { name: "Frame", reference: `${slideover} > div`, replica: ".ui-dialog-popup", ignore: ["height", ...inherited] },
        { name: "Surface", reference: `${slideover} > div > div`, replica: ".ui-dialog-popup::before", ignore: ["height", "background-color", ...inherited] },
      ],
    },
    {
      slug: "kbd",
      state: "rest",
      themes: [...light],
      reference: { url: overview, setup: masked() },
      replica: { url: "/fixture/kbd?children=%E2%8C%98K" },
      parts: [{ name: "Kbd", reference: 'kbd:has-text("⌘K")', replica: ".ui-kbd" }],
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
      slug: "empty",
      state: "rest",
      themes: [...light],
      reference: { url: overview, setup: masked({ waitFor: emptyState }) },
      replica: { url: "/fixture/empty?specimen=NoApplications" },
      parts: [
        { name: "Root", reference: emptyState, replica: ".ui-empty", ignore: ["height", "row-gap", "column-gap"] },
        { name: "Title", reference: `${emptyState} .max-w-100 > * >> nth=0`, replica: ".ui-empty-title" },
        { name: "Description", reference: `${emptyState} .max-w-100 > * >> nth=1`, replica: ".ui-empty-description", ignore: ["height"] },
      ],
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
      slug: "terminal",
      state: "rest",
      themes: [...light],
      reference: { url: mcp, setup: masked({ waitFor: terminalBlock }) },
      replica: { url: "/fixture/terminal?specimen=McpTerminal" },
      parts: [
        { name: "Frame", reference: terminalBlock, replica: ".ui-terminal >> nth=0", ignore: ["height"] },
        { name: "Title", reference: `${terminalBlock} >> p >> nth=0`, replica: ".ui-terminal-title >> nth=0", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "height"] },
      ],
    },
    {
      slug: "code-block",
      state: "rest",
      themes: [...light],
      reference: { url: mcp, setup: masked({ waitFor: terminalBlock }) },
      replica: { url: "/fixture/code-block?specimen=McpCodeBlock" },
      parts: [
        { name: "Frame", reference: terminalBlock, replica: ".ui-code-block >> nth=0", ignore: ["height"] },
        { name: "Title", reference: `${terminalBlock} >> p >> nth=0`, replica: ".ui-code-block-title >> nth=0", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "height"] },
      ],
    },
    {
      slug: "label",
      state: "rest",
      themes: [...light],
      reference: { url: general, setup: masked({ waitFor: field }) },
      replica: { url: "/fixture/label?specimen=Label" },
      parts: [{ name: "Label", reference: `${field} label >> nth=0`, replica: ".ui-label", ignore: ["height", "display"] }],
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
