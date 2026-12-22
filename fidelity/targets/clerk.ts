import type { Step, StyleTargets } from "../lib/types.ts";

const previews = "https://previews.clerkstage.dev";
const signIn = `${previews}/sign-in`;
// Clerk's own "Secured by" badge, the sandbox's logo and its row of sign-in services aren't part of the components.
const noExtras: Step = {
  evaluate: `document.head.appendChild(Object.assign(document.createElement("style"), { textContent: ".cl-footerItem, .cl-logoBox, .cl-modalContent .cl-socialButtonsRoot, .cl-modalContent .cl-dividerRow, .cl-socialButtonsBlockButton__google, .cl-profileSectionItem .cl-providerIcon { display: none !important }" }))`,
};
// The GitHub mark is a mask loaded from Clerk's image host. Inlined, it can be read as a shape.
const inlineMark: Step = {
  evaluate: `(async () => { for (const el of document.querySelectorAll(".cl-providerIcon__github")) { const url = getComputedStyle(el).maskImage.slice(5, -2); if (url.startsWith("https://img.clerk.com/")) el.style.maskImage = "url(\\"data:image/svg+xml," + encodeURIComponent(await (await fetch(url)).text()) + "\\")"; } })()`,
};
const tidy: Step[] = [{ waitFor: "[class*='cl-']:visible" }, { wait: 600 }, noExtras, inlineMark, { wait: 300 }];
const primary = ".cl-formButtonPrimary";
const outline = ".cl-socialButtonsBlockButton__github";
const pricing = `${previews}/pricing-table`;
const members = [{ click: ".cl-navbarButton__members" }, { waitFor: "[role=tab]" }];
const userProfile = `${previews}/user-profile`;
const orgProfile = `${previews}/organization-profile`;
const invite = [...members, { click: ".cl-membersPageInviteButton" }, { waitFor: ".cl-tagInputContainer" }, { wait: 600 }];
const signUp = ".cl-footerActionLink";
const switchRoot = ".cl-switchRoot";
const activeTab = "[role=tab][aria-selected=true]";
const emailMenu = ".cl-profileSectionItem__emailAddresses .cl-menuButtonEllipsis";
const docs = "https://clerk.com/docs/nextjs/getting-started/quickstart";
// The docs set their text in fonts sold under a licence that the replica can't ship.
const suisse = "Suisse Int'l";
const signUp2 = `${previews}/sign-up`;
const tab = (selector: string) => [{ tabTo: selector }, { wait: 400 }];
const over = (selector: string) => [{ hover: selector }, { wait: 400 }];
const summary = "details#manual-steps > summary";
const closeCollapsible = [{ click: ".ui-collapsible-trigger" }, { mouse: [4, 4] as [number, number] }, { wait: 500 }];
const figure = "figure:has(pre) >> nth=0";
const openSteps = [{ click: summary }, { wait: 600 }];
// Each line ends in a fade that only shows once a long line scrolls under it.
const noFade: Step = { evaluate: `document.head.appendChild(Object.assign(document.createElement("style"), { textContent: "figure pre code > span::after { display: none !important }" }))` };
const copyCode = `${figure} >> button[aria-label="Copy code to clipboard"]`;
const searchButton = "button:has(> kbd) >> nth=0";
const openSearch = [{ click: searchButton }, { waitFor: "section[role=dialog] input" }, { wait: 800 }];
const openPalette = [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette" }, { wait: 800 }];
const sdkList = "[role=listbox][aria-label=Suggestions]";
// Each SDK's own logo stands beside its name, and those aren't ours to copy.
const noLogos: Step = { evaluate: "document.querySelectorAll('[role=listbox][aria-label=Suggestions] [role=option]').forEach((el) => { el.querySelector('svg').style.visibility = 'hidden'; })" };
const openSdk = [{ click: 'button[aria-label="Show suggestions"]' }, { waitFor: sdkList }, { wait: 600 }, { mouse: [4, 4] as [number, number] }, noLogos];
const replicaCombobox = [{ click: ".ui-combobox-trigger" }, { waitFor: ".ui-combobox-popup" }, { wait: 600 }, { mouse: [4, 4] as [number, number] }];

export default {
  style: "clerk",
  source: "Clerk's live component previews embedded in clerk.com/docs",
  platform: "web",
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      state: "solid",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/button?specimen=Solid" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "solid-hover",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/button?specimen=Solid" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/button?specimen=Outline" },
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline-hover",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/button?specimen=Outline" },
      force: ["hover"],
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/input?placeholder=Enter%20your%20email%20address" },
      parts: [{ name: "Input", reference: "input#identifier-field", replica: ".ui-input" }],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: pricing },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: ".cl-switchIndicator[data-checked=true]", replica: ".ui-switch[data-checked]" },
        { name: "Thumb", reference: ".cl-switchIndicator[data-checked=true] .cl-switchThumb", replica: ".ui-switch[data-checked] .ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: pricing, setup: [{ click: ".cl-switchRoot" }, { waitFor: ".cl-switchIndicator[data-checked=false]" }, { wait: 400 }] },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: ".cl-switchIndicator[data-checked=false]", replica: ".ui-switch:not([data-checked])" },
        { name: "Thumb", reference: ".cl-switchIndicator[data-checked=false] .cl-switchThumb", replica: ".ui-switch:not([data-checked]) .ui-switch-thumb" },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: orgProfile, setup: [...tidy, ...members] },
      replica: { url: "/fixture/tabs?specimen=Tabs" },
      parts: [
        { name: "Active", reference: "[role=tab][aria-selected=true]", replica: ".ui-tabs-tab[data-selected]" },
        { name: "Tab", reference: "[role=tab][aria-selected=false]", replica: ".ui-tabs-tab:not([data-selected])" },
      ],
    },
    {
      slug: "button",
      state: "solid-focus-visible",
      reference: { url: signIn, setup: [...tidy, { tabTo: primary }, { wait: 300 }] },
      replica: { url: "/fixture/button?specimen=Solid", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "solid-active",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/button?specimen=Solid" },
      force: ["active"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "solid-disabled",
      reference: { url: orgProfile, setup: [...tidy, ...invite] },
      replica: { url: "/fixture/button?variant=solid&size=sm&disabled=true&children=Send%20invitations" },
      parts: [{ name: "Button", reference: ".cl-formButtonPrimary", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "outline-focus-visible",
      reference: { url: signIn, setup: [...tidy, { tabTo: outline }, { wait: 300 }] },
      replica: { url: "/fixture/button?specimen=Outline", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: outline, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost",
      reference: { url: orgProfile, setup: [...tidy, ...invite] },
      replica: { url: "/fixture/button?variant=ghost&size=sm&children=Cancel" },
      parts: [{ name: "Button", reference: ".cl-formButtonReset", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-hover",
      reference: { url: orgProfile, setup: [...tidy, ...invite] },
      replica: { url: "/fixture/button?variant=ghost&size=sm&children=Cancel" },
      force: ["hover"],
      parts: [{ name: "Button", reference: ".cl-formButtonReset", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "ghost-focus-visible",
      reference: { url: orgProfile, setup: [...tidy, ...invite, { tabTo: ".cl-formButtonReset" }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=ghost&size=sm&children=Cancel", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: ".cl-formButtonReset", replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "hover",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/input?placeholder=Enter%20your%20email%20address" },
      force: ["hover"],
      parts: [{ name: "Input", reference: "input#identifier-field", replica: ".ui-input" }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: signIn, setup: [...tidy, { tabTo: "input#identifier-field" }, { wait: 300 }] },
      replica: { url: "/fixture/input?placeholder=Enter%20your%20email%20address", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Input", reference: "input#identifier-field", replica: ".ui-input" }],
    },
    {
      slug: "link",
      state: "rest",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/link?href=%23&children=Sign%20up" },
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "hover",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/link?href=%23&children=Sign%20up" },
      force: ["hover"],
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "focus-visible",
      reference: { url: signIn, setup: [...tidy, { tabTo: signUp }, { wait: 300 }] },
      replica: { url: "/fixture/link?href=%23&children=Sign%20up", setup: [{ tabTo: ".ui-link" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link" }],
    },
    {
      slug: "switch",
      state: "on-focus-visible",
      reference: { url: pricing, setup: [{ tabTo: switchRoot }, { wait: 400 }] },
      replica: { url: "/fixture/switch?defaultChecked=true", setup: [{ tabTo: ".ui-switch" }, { wait: 400 }] },
      parts: [{ name: "Track", reference: ".cl-switchIndicator", replica: ".ui-switch" }],
    },
    {
      slug: "switch",
      state: "focus-pointer",
      reference: { url: pricing, setup: [{ click: switchRoot }, { waitFor: ".cl-switchIndicator[data-checked=false]" }, { wait: 400 }] },
      replica: { url: "/fixture/switch?defaultChecked=true", setup: [{ click: ".ui-switch" }, { wait: 400 }] },
      parts: [{ name: "Track", reference: ".cl-switchIndicator", replica: ".ui-switch" }],
    },
    {
      slug: "tabs",
      state: "hover",
      reference: { url: orgProfile, setup: [...tidy, ...members] },
      replica: { url: "/fixture/tabs?specimen=Tabs" },
      force: ["hover"],
      parts: [{ name: "Tab", reference: "[role=tab][aria-selected=false]", replica: ".ui-tabs-tab:not([data-selected])" }],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: { url: orgProfile, setup: [...tidy, ...members, { tabTo: activeTab }, { wait: 300 }] },
      replica: { url: "/fixture/tabs?specimen=Tabs", setup: [{ tabTo: ".ui-tabs-tab[data-selected]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: activeTab, replica: ".ui-tabs-tab[data-selected]" }],
    },
    {
      slug: "tabs",
      state: "focus-pointer",
      reference: { url: orgProfile, setup: [...tidy, ...members, { click: activeTab }, { wait: 300 }] },
      replica: { url: "/fixture/tabs?specimen=Tabs", setup: [{ click: ".ui-tabs-tab[data-selected]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: activeTab, replica: ".ui-tabs-tab[data-selected]" }],
    },
    {
      slug: "select",
      state: "rest",
      reference: { url: orgProfile, setup: [...tidy, ...invite] },
      replica: { url: "/fixture/select?specimen=Select" },
      parts: [{ name: "Trigger", reference: ".cl-selectButton__role", replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "hover",
      reference: { url: orgProfile, setup: [...tidy, ...invite] },
      replica: { url: "/fixture/select?specimen=Select" },
      force: ["hover"],
      parts: [{ name: "Trigger", reference: ".cl-selectButton__role", replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "focus-visible",
      reference: { url: orgProfile, setup: [...tidy, ...invite, { tabTo: ".cl-selectButton__role" }, { wait: 300 }] },
      replica: { url: "/fixture/select?specimen=Select", setup: [{ tabTo: ".ui-select-trigger" }, { wait: 300 }] },
      parts: [{ name: "Trigger", reference: ".cl-selectButton__role", replica: ".ui-select-trigger" }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: userProfile, setup: [...tidy, { click: emailMenu }, { waitFor: ".cl-menuList" }, { wait: 600 }, { mouse: [4, 4] }] },
      replica: { url: "/fixture/menu?specimen=Menu", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { mouse: [4, 4] }] },
      parts: [
        { name: "Popup", reference: ".cl-menuList", replica: ".ui-menu-popup" },
        { name: "Item", reference: ".cl-menuItem", replica: ".ui-menu-item" },
      ],
    },
    {
      slug: "popover",
      state: "open",
      reference: { url: `${previews}/user-button`, setup: [...tidy, { waitFor: ".cl-userButtonPopoverCard" }, { wait: 600 }] },
      replica: { url: "/fixture/popover?specimen=Popover", setup: [{ click: "text=Account" }, { waitFor: ".ui-popover-popup" }, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: ".cl-userButtonPopoverCard", replica: ".ui-popover-popup" },
        { name: "Surface", reference: ".cl-userButtonPopoverMain", replica: ".ui-popover-popup [data-sheet]" },
      ],
    },
    {
      slug: "avatar",
      state: "medium",
      reference: { url: `${previews}/user-button`, setup: tidy },
      replica: { url: "/fixture/avatar?specimen=MediumAvatar" },
      parts: [{ name: "Avatar", reference: ".cl-userButtonAvatarBox", replica: ".ui-avatar", compareWidth: true }],
    },
    {
      slug: "avatar",
      state: "lg",
      reference: { url: userProfile, setup: tidy },
      replica: { url: "/fixture/avatar?specimen=LargeAvatar" },
      parts: [{ name: "Avatar", reference: ".cl-userPreviewAvatarBox", replica: ".ui-avatar", compareWidth: true }],
    },
    {
      slug: "spinner",
      state: "rest",
      reference: { url: orgProfile, setup: [...tidy, ...members] },
      replica: { url: "/fixture/spinner" },
      parts: [{ name: "Spinner", reference: ".cl-spinner", replica: ".ui-spinner", compareWidth: true, ignore: ["transform"] }],
    },
    {
      slug: "table",
      state: "rest",
      reference: { url: orgProfile, setup: [...tidy, ...members] },
      replica: { url: "/fixture/table?specimen=Table" },
      parts: [
        { name: "Table", reference: ".cl-table", replica: ".ui-table" },
        { name: "Head", reference: ".cl-tableHeaderCell >> nth=1", replica: ".ui-table-head >> nth=1" },
        { name: "First", reference: ".cl-tableHeaderCell >> nth=0", replica: ".ui-table-head >> nth=0" },
      ],
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: `${previews}/`, setup: [noExtras, { click: "text=Sign In (Modal)" }, { waitFor: ".cl-modalContent" }, { wait: 800 }] },
      replica: { url: "/fixture/dialog?specimen=Dialog", setup: [{ click: "text=Sign In" }, { waitFor: ".ui-dialog-popup" }, { wait: 800 }] },
      parts: [
        { name: "Popup", reference: ".cl-modalContent .cl-cardBox", replica: ".ui-dialog-popup", ignore: ["transition"] },
        { name: "Surface", reference: ".cl-modalContent .cl-card", replica: ".ui-dialog-popup [data-sheet]" },
      ],
    },
    {
      slug: "badge",
      state: "primary",
      reference: { url: userProfile, setup: tidy },
      replica: { url: "/fixture/badge?variant=primary&children=Primary" },
      parts: [{ name: "Badge", reference: ".cl-badge", replica: ".ui-badge" }],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: signIn, setup: tidy },
      replica: { url: "/fixture/card?specimen=Card" },
      parts: [{ name: "Card", reference: ".cl-cardBox", replica: ".ui-card" }],
    },
    {
      slug: "kbd",
      state: "rest",
      foreignFont: suisse,
      reference: { url: docs },
      replica: { url: "/fixture/kbd?specimen=Kbd" },
      parts: [{ name: "Kbd", reference: `${searchButton} >> kbd >> nth=0`, replica: ".ui-kbd" }],
    },
    {
      slug: "collapsible",
      state: "closed",
      foreignFont: suisse,
      reference: { url: docs },
      replica: { setup: closeCollapsible },
      parts: [{ name: "Trigger", reference: summary, replica: ".ui-collapsible-trigger", ignore: ["transition"] }],
    },
    {
      slug: "collapsible",
      state: "hover",
      foreignFont: suisse,
      reference: { url: docs, setup: over(summary) },
      replica: { setup: [...closeCollapsible, ...over(".ui-collapsible-trigger")] },
      parts: [{ name: "Trigger", reference: summary, replica: ".ui-collapsible-trigger", ignore: ["transition"] }],
    },
    {
      slug: "collapsible",
      state: "focus-visible",
      foreignFont: suisse,
      reference: { url: docs, setup: tab(summary) },
      replica: { setup: [...closeCollapsible, ...tab(".ui-collapsible-trigger")] },
      parts: [{ name: "Trigger", reference: summary, replica: ".ui-collapsible-trigger", ignore: ["transition"] }],
    },
    {
      slug: "collapsible",
      state: "open",
      foreignFont: suisse,
      reference: { url: docs, setup: [{ click: summary }, { mouse: [4, 4] }, { wait: 600 }] },
      parts: [
        { name: "Trigger", reference: summary, replica: ".ui-collapsible-trigger", ignore: ["transition"] },
        { name: "Panel", reference: "details#manual-steps[open] > :not(summary) >> nth=0", replica: ".ui-collapsible-panel" },
      ],
    },
    {
      slug: "code-block",
      state: "rest",
      foreignFont: suisse,
      reference: { url: docs, setup: [...openSteps, noFade, { wait: 300 }] },
      replica: { url: "/fixture/code-block?specimen=CodeBlock" },
      parts: [
        { name: "Block", reference: figure, replica: ".ui-code-block", ignore: ["font-family"] },
        { name: "Content", reference: `${figure} >> pre`, replica: ".ui-code-block-content", ignore: ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "box-shadow", "font-family"] },
        { name: "Copy", reference: copyCode, replica: ".ui-code-block-copy", ignore: ["transition"] },
      ],
    },
    {
      slug: "code-block",
      state: "copy-hover",
      foreignFont: suisse,
      reference: { url: docs, setup: [...openSteps, ...over(copyCode)] },
      replica: { setup: over(".ui-code-block-copy") },
      parts: [{ name: "Copy", reference: copyCode, replica: ".ui-code-block-copy", ignore: ["transition"] }],
    },
    {
      slug: "code-block",
      state: "copy-focus-visible",
      foreignFont: suisse,
      reference: { url: docs, setup: [...openSteps, { press: "Tab" }, { focus: copyCode }, { wait: 400 }] },
      replica: { setup: [{ press: "Tab" }, { focus: ".ui-code-block-copy" }, { wait: 400 }] },
      parts: [{ name: "Copy", reference: copyCode, replica: ".ui-code-block-copy", ignore: ["transition"] }],
    },
    {
      slug: "command-palette",
      state: "open",
      foreignFont: suisse,
      reference: { url: docs, setup: openSearch },
      replica: { url: "/fixture/command-palette?specimen=CommandPalette", setup: openPalette },
      parts: [
        { name: "Popup", reference: "div[data-rac]:has(> section[role=dialog])", replica: ".ui-command-palette" },
        { name: "Input", reference: "section[role=dialog] input", replica: ".ui-command-palette-input", ignore: ["height", "padding-right", "padding-left"] },
      ],
    },
    {
      slug: "combobox",
      state: "open",
      foreignFont: suisse,
      reference: { url: docs, setup: openSdk },
      replica: { url: "/fixture/combobox?specimen=Combobox", setup: replicaCombobox },
      parts: [
        { name: "Popup", reference: sdkList, replica: ".ui-combobox-popup", ignore: ["marks"] },
        { name: "Item", reference: `${sdkList} [role=option]:not([data-focused]) >> nth=0`, replica: ".ui-combobox-item:not([data-highlighted]) >> nth=0" },
      ],
    },
    {
      slug: "combobox",
      state: "highlighted",
      foreignFont: suisse,
      reference: { url: docs, setup: openSdk },
      replica: { url: "/fixture/combobox?specimen=Combobox", setup: [...replicaCombobox, { hover: ".ui-combobox-item >> nth=0" }, { wait: 300 }] },
      parts: [{ name: "Item", reference: `${sdkList} [role=option][data-focused]`, replica: ".ui-combobox-item[data-highlighted]" }],
    },
    {
      slug: "label",
      state: "rest",
      reference: { url: signUp2, setup: tidy },
      replica: { url: "/fixture/label?children=Email%20address" },
      parts: [{ name: "Label", reference: ".cl-formFieldLabel >> nth=0", replica: ".ui-label" }],
    },
    {
      slug: "field",
      state: "rest",
      reference: { url: signUp2, setup: tidy },
      replica: { url: "/fixture/field?specimen=Field" },
      parts: [
        { name: "Field", reference: ".cl-formField >> nth=0", replica: ".ui-field", ignore: ["row-gap", "column-gap"] },
        { name: "Label", reference: ".cl-formFieldLabel >> nth=0", replica: ".ui-field-label" },
      ],
    },
    {
      slug: "separator",
      state: "rest",
      reference: { url: signUp2, setup: tidy },
      parts: [{ name: "Separator", reference: ".cl-dividerLine >> nth=0", replica: ".ui-separator[data-orientation=horizontal] >> nth=0" }],
    },
    {
      slug: "form",
      state: "rest",
      reference: { url: signUp2, setup: tidy },
      replica: { url: "/fixture/form?specimen=Form" },
      parts: [{ name: "Form", reference: ".cl-form >> nth=0", replica: ".ui-form" }],
    },
    {
      slug: "context-menu",
      state: "open",
      reference: { url: userProfile, setup: [...tidy, { click: emailMenu }, { waitFor: ".cl-menuList" }, { wait: 600 }, { mouse: [4, 4] }] },
      replica: {
        url: "/fixture/context-menu?specimen=ContextMenu",
        setup: [
          { evaluate: `(() => { const t = document.querySelector(".ui-context-menu-trigger"); const r = t.getBoundingClientRect(); t.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: r.x + 10, clientY: r.y + 10, button: 2 })); })()` },
          { waitFor: ".ui-menu-popup" },
          { wait: 600 },
        ],
      },
      parts: [
        { name: "Popup", reference: ".cl-menuList", replica: ".ui-menu-popup" },
        { name: "Item", reference: ".cl-menuItem", replica: ".ui-menu-item" },
      ],
    },
  ],
} satisfies StyleTargets;
