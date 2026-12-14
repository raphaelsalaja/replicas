import type { Step, StyleTargets } from "../lib/types.ts";

const app = "https://app.family.co";
const home = `${app}/`;
const account = `${app}/account`;
const security = `${app}/account-security`;
const contacts = `${app}/address-book`;
const importer = `${app}/import`;
const connections = `${app}/connections`;
const disconnect = 'button[aria-label="Disconnect"]';
const tip = "[data-fidelity-tip]";
const markTip: Step = {
  evaluate: `(() => {
    const wrapper = document.querySelector("[data-radix-popper-content-wrapper]");
    const painted = [...wrapper.querySelectorAll("*")].find((el) => {
      const style = getComputedStyle(el);
      return style.backgroundColor !== "rgba(0, 0, 0, 0)" || style.boxShadow !== "none";
    });
    painted?.setAttribute("data-fidelity-tip", "");
  })()`,
};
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
const spec = (value: unknown) => encodeURIComponent(JSON.stringify(value));
const authentication = {
  title: "Authentication",
  rows: [
    { label: "Password", control: { type: "text", value: "Enabled" } },
    { label: "Passkey", control: { type: "text", value: "1 Passkey" } },
  ],
};
const settings = `/fixture/settings?spec=${spec({ width: 472, sections: [authentication] })}`;
const danger = `/fixture/settings?spec=${spec({ width: 472, sections: [{ variant: "danger", rows: [{ label: "Password", control: { type: "button", label: "Remove Password", variant: "secondary" } }] }] })}`;
const layout = (active: string) =>
  `/fixture/settings-layout?spec=${spec({
    height: 720,
    title: "Account",
    nav: [{ items: ["Your Wallets", "Address Book", "Connected Apps", "Security"].map((label) => ({ label, active: label === active || undefined })) }],
    sections: [authentication],
  })}`;
const section = 'section:has(h1:text-is("Authentication"))';
const navItem = (name: string) => `aside li[id="${name}"] > a`;
const replicaItem = (name: string) => `.ui-settings-layout-nav-item:has-text("${name}")`;
const iconless = ["height"];
const footerLink = 'aside a[href="https://family.co/privacy"]';
const mutedLink = "/fixture/link?variant=muted&href=%23&children=Privacy";
const search = 'main input[type="search"]';
const searchFrame = '[class*="EkH3Mq__inputContainer"]:has(input[type="search"])';
const accountAvatar = 'aside[class*="8Bqjaq__sidebar"] [class*="rINl7W__avatar"]:visible';

export default {
  style: "family",
  source: "Family (Aave Account) web app at app.family.co, logged in",
  platform: "web",
  auth: true,
  theme: { mode: "storage", key: "family-global-settings", light: '{"appTheme":"light"}', dark: '{"appTheme":"dark"}' },
  targets: [
    {
      slug: "settings",
      state: "rest",
      reference: { url: account },
      replica: { url: settings },
      parts: [
        { name: "Section", reference: `${section} [class*="nmw5MG__container"]`, replica: ".ui-settings-section", ignore: ["height"] },
        { name: "Header", reference: `${section} [class*="nmw5MG__heading"]`, replica: ".ui-settings-header" },
        { name: "Title", reference: `${section} [class*="nmw5MG__heading"] h1`, replica: ".ui-settings-title" },
        { name: "Group", reference: `${section} [class*="WTrvUa__container"]`, replica: ".ui-settings-group" },
        { name: "Row", reference: 'a[href="/account/password"] [class*="0wO2Nq__content"]', replica: ".ui-settings-row" },
        { name: "Label", reference: 'a[href="/account/password"] h2', replica: ".ui-settings-label" },
        { name: "Value", reference: 'a[href="/account/password"] [class*="0wO2Nq__action"] > span', replica: ".ui-settings-control > span" },
      ],
    },
    {
      slug: "settings",
      state: "danger",
      reference: { url: `${account}/password` },
      replica: { url: danger },
      parts: [{ name: "Danger", reference: 'a[href="/account/password/remove"]', replica: ".ui-settings-group[data-variant='danger'] .ui-button" }],
    },
    {
      slug: "settings-layout",
      state: "rest",
      reference: { url: account },
      replica: { url: layout("") },
      parts: [
        { name: "Nav", reference: 'aside[class*="8Bqjaq__sidebar"]', replica: ".ui-settings-layout-nav" },
        { name: "NavItem", reference: navItem("Your Wallets"), replica: replicaItem("Your Wallets"), ignore: iconless },
        { name: "Page", reference: 'main[class*="8Bqjaq__page"]', replica: ".ui-settings-layout-content", ignore: ["height", "padding-top"] },
        { name: "Content", reference: '[class*="8Bqjaq__content"]', replica: ".ui-settings-layout-content > .ui-settings", ignore: ["height"] },
        { name: "Title", reference: 'header[class*="8Bqjaq__topbar"] h1', replica: ".ui-settings-layout-title" },
      ],
    },
    {
      slug: "settings-layout",
      state: "item-hover",
      reference: { url: account },
      replica: { url: layout("") },
      force: ["hover"],
      parts: [{ name: "NavItem", reference: navItem("Your Wallets"), replica: replicaItem("Your Wallets"), ignore: iconless }],
    },
    {
      slug: "settings-layout",
      state: "item-active",
      reference: { url: security },
      replica: { url: layout("Security") },
      parts: [{ name: "NavItem", reference: navItem("Security"), replica: replicaItem("Security"), ignore: iconless }],
    },
    {
      slug: "settings-layout",
      state: "item-focus-visible",
      reference: { url: account, setup: [{ tabTo: navItem("Address Book") }, { wait: 200 }] },
      replica: { url: layout(""), setup: [{ tabTo: replicaItem("Address Book") }, { wait: 200 }] },
      parts: [{ name: "NavItem", reference: navItem("Address Book"), replica: replicaItem("Address Book"), ignore: iconless }],
    },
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
      slug: "button",
      state: "primary-focus-visible",
      reference: { url: importer, setup: [{ tabTo: primary }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=primary&size=md&children=Import", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: primary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-focus-visible",
      reference: { url: account, setup: [{ tabTo: secondary }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=secondary&size=md&children=Edit%20Details", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: secondary, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-xs-focus-pointer",
      reference: { url: contacts, setup: [{ click: paste }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=primary&size=xs&children=Paste", setup: [{ click: ".ui-button" }, { mouse: [4, 4] }, { wait: 400 }] },
      parts: [{ name: "Button", reference: paste, replica: ".ui-button" }],
    },
    {
      slug: "switch",
      state: "off-focus-visible",
      reference: { url: security, setup: [{ tabTo: 'button[role="switch"][aria-checked="false"]' }, { wait: 300 }] },
      replica: { url: "/fixture/switch", setup: [{ tabTo: ".ui-switch" }, { wait: 300 }] },
      parts: [
        { name: "Track", reference: 'button[role="switch"][aria-checked="false"]', replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: 'button[role="switch"][aria-checked="false"]::after', replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "tabs",
      state: "focus-visible",
      reference: { url: importer, setup: [{ tabTo: '[role="tab"][data-state="active"]' }, { wait: 300 }] },
      replica: { url: "/fixture/tabs", setup: [{ tabTo: ".ui-tabs-tab[data-selected]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: '[role="tab"][data-state="active"]', replica: ".ui-tabs-tab[data-selected]", ignore: ["background-color", "box-shadow"] }],
    },
    {
      slug: "input",
      state: "focus-visible",
      reference: { url: home, setup: [...editWallet, { tabTo: "#wallet-name" }, { wait: 300 }] },
      replica: { url: "/fixture/input?size=large&defaultValue=Test%20Wallet%20%231&placeholder=Wallet%20Name", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [
        { name: "Input", reference: "#wallet-name", replica: ".ui-input", ignore: frame },
        { name: "Frame", reference: "div:has(> div > #wallet-name)", replica: ".ui-input", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", ...inherited, "letter-spacing"] },
      ],
    },
    {
      slug: "menu",
      state: "item-highlighted",
      reference: { url: home, setup: [{ click: dots }, { waitFor: menu }, { mouse: [4, 4] }, { wait: 300 }, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { url: "/fixture/menu?page", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { mouse: [4, 4] }, { wait: 300 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [
        {
          name: "Item",
          reference: `${menu} [role="menuitem"][data-highlighted] > :is(a, button)`,
          replica: ".ui-menu-item[data-highlighted]",
          ignore: ["width", "outline-style", "outline-width", "outline-color", "outline-offset"],
        },
        {
          name: "Ring",
          reference: `${menu} [role="menuitem"][data-highlighted]`,
          replica: ".ui-menu-item[data-highlighted]",
          ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "background-color", "transition", ...inherited, "letter-spacing"],
        },
      ],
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
        { name: "Active", reference: '[role="tab"][data-state="active"]', replica: ".ui-tabs-tab[data-selected]", ignore: ["background-color", "box-shadow"] },
        { name: "Tab", reference: '[role="tab"][data-state="inactive"]', replica: ".ui-tabs-tab:not([data-selected])" },
      ],
    },
    {
      slug: "link",
      state: "muted",
      reference: { url: account },
      replica: { url: mutedLink },
      parts: [{ name: "Link", reference: footerLink, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "muted-hover",
      reference: { url: account },
      replica: { url: mutedLink },
      force: ["hover"],
      parts: [{ name: "Link", reference: footerLink, replica: ".ui-link" }],
    },
    {
      slug: "link",
      state: "muted-focus-visible",
      reference: { url: account, setup: [{ tabTo: footerLink }, { wait: 300 }] },
      replica: { url: mutedLink, setup: [{ tabTo: ".ui-link" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: footerLink, replica: ".ui-link" }],
    },
    {
      slug: "input-group",
      state: "rest",
      reference: { url: contacts },
      replica: { url: "/fixture/input-group" },
      parts: [
        { name: "Frame", reference: searchFrame, replica: ".ui-input-group" },
        { name: "Input", reference: search, replica: ".ui-input-group-input", ignore: ["padding-left", "padding-right"] },
      ],
    },
    {
      slug: "input-group",
      state: "focus-visible",
      reference: { url: contacts, setup: [{ tabTo: search }, { wait: 300 }] },
      replica: { url: "/fixture/input-group", setup: [{ tabTo: ".ui-input-group-input" }, { wait: 300 }] },
      parts: [
        { name: "Frame", reference: searchFrame, replica: ".ui-input-group" },
        { name: "Input", reference: search, replica: ".ui-input-group-input", ignore: ["padding-left", "padding-right"] },
      ],
    },
    {
      slug: "text",
      state: "body",
      reference: { url: connections, setup: [{ waitFor: disconnect }, { wait: 600 }] },
      replica: { url: "/fixture/text?children=app.aave.com" },
      parts: [{ name: "Text", reference: 'main li h2:text-is("app.aave.com")', replica: ".ui-text" }],
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: connections, setup: [{ hover: disconnect }, { waitFor: "[data-radix-popper-content-wrapper]" }, { wait: 600 }, markTip] },
      replica: { setup: [{ hover: '.ui-button:has-text("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: tip, replica: ".ui-tooltip-popup", ignore: ["height", "transform"] }],
    },
    {
      slug: "avatar",
      state: "small",
      reference: { url: account },
      replica: { url: "/fixture/avatar?size=small" },
      parts: [{ name: "Avatar", reference: accountAvatar, replica: ".ui-avatar" }],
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
      replica: { url: "/fixture/menu?page", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { mouse: [4, 4] }, { wait: 400 }] },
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
      replica: { url: "/fixture/dialog?page", setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: '[role="dialog"]', replica: ".ui-dialog-popup", ignore: ["height", "transform", "top", "bottom", ...inherited] }],
    },
    {
      slug: "field",
      state: "rest",
      reference: { url: home, setup: editWallet },
      replica: { url: "/fixture/field" },
      parts: [{ name: "Label", reference: "label[for=wallet-name]", replica: ".ui-field-label", ignore: ["width"] }],
    },
    {
      slug: "label",
      state: "rest",
      reference: { url: home, setup: editWallet },
      replica: { url: "/fixture/label?children=Wallet%20Name" },
      parts: [{ name: "Label", reference: "label[for=wallet-name]", replica: ".ui-label", ignore: ["width", "height", "padding-bottom"] }],
    },
    {
      slug: "toast",
      state: "open",
      reference: { url: home, setup: [{ click: dots }, { waitFor: menu }, { wait: 300 }, { click: '[role="menuitem"]:has-text("Copy Address")' }, { waitFor: "[class*=__toast]" }, { wait: 900 }] },
      replica: { url: "/fixture/toast", setup: [{ click: ".ui-button" }, { waitFor: ".ui-toast" }, { wait: 900 }] },
      parts: [
        { name: "Toast", reference: "[class*=__toast]", replica: ".ui-toast", ignore: ["width", "height", "transform", "transition", "padding-top", "padding-right", "padding-bottom", "padding-left"] },
        { name: "Title", reference: "[class*=__toast] p", replica: ".ui-toast-title", ignore: ["width"] },
      ],
    },
  ],
} satisfies StyleTargets;
