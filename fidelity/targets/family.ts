import type { Step, StyleTargets } from "../lib/types.ts";

const app = "https://app.family.co";
const home = `${app}/`;
const account = `${app}/account`;
const security = `${app}/account-security`;
const contacts = `${app}/address-book`;
const importer = `${app}/import`;
const dots = 'li:has(h2:text-is("Test Wallet #1")) button[aria-haspopup="menu"]';
const menu = '[role="menu"]';
const editWallet: Step[] = [{ click: dots }, { waitFor: menu }, { wait: 300 }, { click: '[role="menuitem"]:has-text("Edit Wallet")' }, { waitFor: "#wallet-name" }, { wait: 600 }];
const primary = 'button[data-variant="primary"][data-size="md"]:has-text("Import")';
const paste = 'button[aria-label="Paste From Clipboard"][data-variant="primary"][data-size="xs"]';
const secondary = 'button[data-variant="secondary"][data-size="md"]:has-text("Edit Details")';
const logout = 'button#button-logout[data-variant="secondary"][data-size="lg"]';
const inherited = ["color", "font-size", "font-weight", "line-height"];
const hideWallets = `for (const li of document.querySelectorAll('ul[data-variant="dashboard-item"] li')) {
  if (!/Test Wallet/.test(li.textContent)) { li.remove(); continue; }
  const walker = document.createTreeWalker(li, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) walker.currentNode.nodeValue = walker.currentNode.nodeValue.replace(/0[x×][0-9a-f]+(\\.{3}|…)[0-9a-f]+/gi, "0×0000...0000").replace(/\\$[\\d,.]+/g, "$0.00");
}`;
const frame = ["box-shadow", "background-color", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "transition"];

export default {
  style: "family",
  source: "Family (Aave Account) web app at app.family.co, logged in",
  platform: "web",
  auth: true,
  theme: { mode: "storage", key: "family-global-settings", light: '{"appTheme":"light"}', dark: '{"appTheme":"dark"}' },
  targets: [
    {
      slug: "button",
      state: "primary",
      reference: { url: importer },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Import" },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-hover",
      reference: { url: importer },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Import" },
      force: ["hover"],
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-xs",
      reference: { url: contacts },
      replica: { url: "/fixture/button?variant=primary&size=xs&children=Paste" },
      parts: [{ name: "Button", reference: paste, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary",
      reference: { url: account },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Edit%20Details" },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-hover",
      reference: { url: account },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Edit%20Details" },
      force: ["hover"],
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-lg",
      reference: { url: account },
      replica: { url: "/fixture/button?variant=secondary&size=lg&children=Logout" },
      parts: [{ name: "Button", reference: logout, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: home, setup: editWallet },
      replica: { url: "/fixture/input?size=large&defaultValue=Test%20Wallet%20%231&placeholder=Wallet%20Name" },
      parts: [
        { name: "Input", reference: "#wallet-name", replica: ".ui-input", ignore: frame },
        { name: "Frame", reference: "div:has(> div > #wallet-name)", replica: ".ui-input", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", ...inherited, "letter-spacing"] },
      ],
    },
    {
      slug: "textarea",
      state: "focus",
      reference: { url: importer, setup: [{ focus: "textarea#secret-recovery-phrase" }, { wait: 300 }] },
      replica: { url: "/fixture/textarea?placeholder=Secret%20Recovery%20Phrase", setup: [{ focus: ".ui-textarea" }, { wait: 300 }] },
      parts: [
        { name: "Textarea", reference: "textarea#secret-recovery-phrase", replica: ".ui-textarea", ignore: [...frame, "height", "min-height"] },
        { name: "Frame", reference: "div:has(> textarea#secret-recovery-phrase)", replica: ".ui-textarea", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "height", "min-height", ...inherited, "letter-spacing"] },
      ],
    },
    {
      slug: "switch",
      state: "off",
      reference: { url: security },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: 'button[role="switch"][aria-checked="false"]', replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: 'button[role="switch"][aria-checked="false"]::after', replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: account },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: 'button[role="switch"][aria-checked="true"]', replica: ".ui-switch[data-checked]", ignore: inherited },
        { name: "Thumb", reference: 'button[role="switch"][aria-checked="true"]::after', replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: importer },
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "List", reference: '[role="tablist"]', replica: ".ui-tabs-list", ignore: ["height"] },
        { name: "Active", reference: '[role="tab"][data-state="active"]', replica: ".ui-tabs-tab[data-active]", ignore: ["background-color", "box-shadow"] },
        { name: "Tab", reference: '[role="tab"][data-state="inactive"]', replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      state: "default",
      reference: { url: security },
      replica: { url: "/fixture/badge?children=Current%20Device" },
      parts: [
        { name: "Badge", reference: 'li p:has(> span:text-is("Current Device"))', replica: ".ui-badge", ignore: [...inherited, "letter-spacing"] },
        {
          name: "Label",
          reference: 'li p > span:text-is("Current Device")',
          replica: ".ui-badge",
          ignore: ["width", "height", "padding-top", "padding-right", "padding-bottom", "padding-left", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "background-color", "line-height"],
        },
      ],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: home, setup: [{ waitFor: 'ul[data-variant="dashboard-item"] li' }, { evaluate: hideWallets }] },
      replica: { url: "/fixture/card" },
      parts: [
        {
          name: "Card",
          reference: 'div:has(> div > div > ul[data-variant="dashboard-item"])',
          replica: ".ui-card",
          ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", ...inherited],
        },
      ],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: home, setup: [{ click: dots }, { waitFor: menu }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: "/components/menu", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { mouse: [4, 4] }, { wait: 400 }] },
      parts: [
        { name: "Popup", reference: menu, replica: ".ui-menu-popup", ignore: ["height", "width"] },
        { name: "Item", reference: `${menu} [role="menuitem"]:not([data-highlighted]) > :is(a, button)`, replica: ".ui-menu-item:not([data-highlighted])", ignore: ["width"] },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { click: dots }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: "text=Account" }],
      },
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: home, setup: editWallet },
      replica: { url: "/components/dialog", setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: '[role="dialog"]', replica: ".ui-dialog-popup", ignore: ["height", "transform", "top", "bottom", ...inherited] }],
    },
  ],
} satisfies StyleTargets;
