import type { Step, StyleTargets } from "../lib/types.ts";

const app = "https://linear.app/$LINEAR_WORKSPACE";
const preferences = `${app}/settings/account/preferences`;
const issues = `${app}/my-issues/assigned`;
const helpMenu = 'button[aria-label="Open Help menu"]';
const menu = '[data-animated-popover-container][aria-label="Menu"]';
const firstDay = '[id="general.firstDayOfWeek-control"]';
const pointerCursors = '[id="interfaceAndTheme.pointerCursors-control"]';
const emoticons = '[id="general.convertTextEmoticons-control"]';
const inherited = ["color", "font-size", "font-weight", "line-height"];
const login = "https://linear.app/login";
const google = 'button:has-text("Continue with Google")';
const emailButton = 'button[type=button]:has-text("Continue with email")';
const emailInput = 'input[placeholder^="Enter your email"]';
const signUp = 'a[href="/signup"]';
type Page = { url: string; setup: Step[] };
const loginPage: Page = { url: login, setup: [{ waitFor: google }, { wait: 400 }] };
const emailPage: Page = { url: login, setup: [{ click: emailButton }, { waitFor: emailInput }, { wait: 400 }, { evaluate: "document.activeElement?.blur()" }, { mouse: [4, 4] }, { wait: 300 }] };
const primaryLarge = "/fixture/button?variant=primary&size=large&children=Continue%20with%20Google";
const secondaryLarge = "/fixture/button?variant=secondary&size=large&children=Continue%20with%20email";
const fixture = (url: string, steps: Step[] = []): Page => ({ url, setup: steps });
const largeInput = "/fixture/input?size=large&placeholder=Enter%20your%20email%20address%E2%80%A6";
const tabbed = (side: Page, selector: string): Page => ({ url: side.url, setup: [...side.setup, { tabTo: selector }, { wait: 300 }] });
const hovered = (side: Page, selector: string): Page => ({ url: side.url, setup: [...side.setup, { hover: selector }, { wait: 300 }] });

export default {
  style: "linear",
  source: "Linear web app, logged in",
  platform: "web",
  auth: true,
  login: "https://linear.app/login",
  env: ["LINEAR_WORKSPACE", "LINEAR_ISSUE"],
  theme: { mode: "media" },
  targets: [
    {
      slug: "switch",
      state: "off",
      reference: { url: preferences },
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: pointerCursors, replica: ".ui-switch", ignore: inherited },
        { name: "Thumb", reference: `${pointerCursors}::after`, replica: ".ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "switch",
      state: "on",
      reference: { url: preferences },
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: emoticons, replica: ".ui-switch[data-checked]", ignore: inherited },
        { name: "Thumb", reference: `${emoticons}::after`, replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
      ],
    },
    {
      slug: "select",
      state: "rest",
      reference: { url: preferences },
      replica: { url: "/fixture/select?variant=secondary" },
      parts: [{ name: "Trigger", reference: firstDay, replica: ".ui-select-trigger" }],
    },
    {
      slug: "select",
      state: "open",
      reference: { url: preferences, setup: [{ click: firstDay }, { wait: 600 }] },
      replica: { url: "/fixture/select?variant=secondary", setup: [{ click: ".ui-select-trigger" }, { wait: 600 }, { hover: ".ui-select-item:not([data-selected])" }, { mouse: [4, 4] }, { wait: 200 }] },
      parts: [
        { name: "Popup", reference: "[role=presentation][data-select-variant][data-open]", replica: ".ui-select-popup", ignore: ["height"] },
        { name: "Item", reference: "[role=listbox] [role=option][aria-selected=false]:not([data-highlighted])", replica: ".ui-select-item:not([data-selected], [data-highlighted])" },
        { name: "Selected", reference: "[role=listbox] [role=option][aria-selected=true]", replica: ".ui-select-item[data-selected]" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { click: firstDay }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: ".ui-select-trigger" }],
      },
    },
    {
      slug: "button",
      state: "borderless",
      reference: { url: preferences },
      replica: { url: "/fixture/button?variant=borderless&size=normal&children=Customize" },
      parts: [{ name: "Button", reference: 'button[aria-label="Customize sidebar"]', replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "borderless-hover",
      reference: { url: preferences },
      replica: { url: "/fixture/button?variant=borderless&size=normal&children=Customize" },
      force: ["hover"],
      parts: [{ name: "Button", reference: 'button[aria-label="Customize sidebar"]', replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "muted",
      reference: { url: issues },
      replica: { url: "/fixture/button?variant=muted&size=medium&children=New%20issue" },
      parts: [{ name: "Button", reference: 'button[aria-label="New issue"]', replica: ".ui-button", ignore: ["padding-left"] }],
    },
    {
      slug: "input",
      state: "rest",
      reference: { url: `${app}/settings/account/profile` },
      replica: { url: "/fixture/input?size=normal&placeholder=Software%20engineer" },
      parts: [{ name: "Input", reference: "input#title", replica: ".ui-input" }],
    },
    {
      slug: "text",
      state: "title",
      reference: { url: `${app}/issue/$LINEAR_ISSUE` },
      replica: { url: "/fixture/text?variant=title2&children=Polish%20keyboard%20shortcut%20hints" },
      parts: [{ name: "Text", reference: '[role=textbox][aria-label="Issue title"]', replica: ".ui-text", ignore: ["height"] }],
    },
    {
      slug: "tabs",
      state: "rest",
      reference: { url: issues },
      parts: [
        { name: "Active", reference: 'a[href$="/my-issues/assigned"][data-disabled][data-active=true]', replica: ".ui-tabs-tab[data-selected]" },
        { name: "Tab", reference: 'a[href$="/my-issues/created"][data-disabled]', replica: ".ui-tabs-tab:not([data-selected])" },
      ],
    },
    {
      slug: "avatar",
      state: "small",
      reference: { url: issues },
      parts: [
        {
          name: "Avatar",
          reference: '[data-list-row] img[alt^="Avatar of"]',
          replica: '.ui-avatar[data-size="small"]',
          compareWidth: true,
          ignore: [...inherited, "background-color", "box-shadow"],
        },
      ],
    },
    {
      slug: "card",
      state: "rest",
      reference: { url: preferences },
      parts: [{ name: "Card", reference: "main section:has(> ul)", replica: ".ui-card", ignore: ["height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", ...inherited] }],
    },
    {
      slug: "menu",
      state: "open",
      reference: { url: issues, setup: [{ click: helpMenu }, { waitFor: menu }] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }] },
      parts: [
        { name: "Popup", reference: menu, replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-bottom"] },
        { name: "Item", reference: `${menu} li[role=option][data-focused=false]`, replica: ".ui-menu-item:not([data-highlighted])" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { click: helpMenu }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: "text=Account" }],
      },
    },
    {
      slug: "kbd",
      state: "menu",
      reference: { url: issues, setup: [{ click: helpMenu }, { waitFor: menu }] },
      replica: { url: "/fixture/kbd?children=%3F" },
      parts: [{ name: "Kbd", reference: `${menu} kbd`, replica: ".ui-kbd" }],
    },
    {
      slug: "command-palette",
      state: "open",
      reference: { url: issues, setup: [{ press: "ControlOrMeta+k" }, { waitFor: 'input[aria-label="Command menu"]' }] },
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette-input" }] },
      parts: [
        {
          name: "Popup",
          reference: "div[data-focus-trap-active]:has(> div > [data-action-menu-input])",
          replica: ".ui-command-palette",
          compareWidth: true,
          ignore: ["height"],
        },
        { name: "Input", reference: 'input[aria-label="Command menu"]', replica: ".ui-command-palette-input", ignore: ["padding-right"] },
        { name: "Item", reference: "[role=listbox] li[role=option][data-focused=false]", replica: ".ui-command-palette-item:not([data-highlighted])" },
        { name: "Highlighted", reference: "[role=listbox] li[role=option][data-focused=true]", replica: ".ui-command-palette-item[data-highlighted]" },
      ],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { press: "ControlOrMeta+k" }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: "text=Open command menu" }],
      },
    },
    {
      slug: "dialog",
      state: "open",
      reference: { url: issues, setup: [{ press: "c" }, { waitFor: "#fast_create_modal_content" }] },
      replica: { setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }] },
      parts: [{ name: "Popup", reference: "#fast_create_modal_content", replica: ".ui-dialog-popup", ignore: ["height", ...inherited] }],
      motion: {
        part: "Popup",
        reference: [{ press: "Escape" }, { wait: 400 }, { press: "c" }],
        replica: [{ press: "Escape" }, { wait: 400 }, { click: "text=Remove member" }],
      },
    },
    {
      slug: "tooltip",
      state: "open",
      reference: { url: issues, setup: [{ hover: 'button[aria-label="Display options"]' }, { waitFor: "[role=tooltip]" }] },
      replica: { setup: [{ hover: "text=Search" }, { waitFor: ".ui-tooltip-popup" }] },
      parts: [{ name: "Popup", reference: "[role=tooltip]", replica: ".ui-tooltip-popup" }],
    },
    {
      slug: "button",
      state: "primary-large",
      reference: loginPage,
      replica: fixture(primaryLarge),
      parts: [{ name: "Button", reference: google, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-large-hover",
      reference: hovered(loginPage, google),
      replica: hovered(fixture(primaryLarge), ".ui-button"),
      parts: [{ name: "Button", reference: google, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-large-focus-visible",
      reference: tabbed(loginPage, google),
      replica: tabbed(fixture(primaryLarge), ".ui-button"),
      parts: [{ name: "Button", reference: google, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-large",
      reference: loginPage,
      replica: fixture(secondaryLarge),
      parts: [{ name: "Button", reference: emailButton, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-large-hover",
      reference: hovered(loginPage, emailButton),
      replica: hovered(fixture(secondaryLarge), ".ui-button"),
      parts: [{ name: "Button", reference: emailButton, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "secondary-large-focus-visible",
      reference: tabbed(loginPage, emailButton),
      replica: tabbed(fixture(secondaryLarge), ".ui-button"),
      parts: [{ name: "Button", reference: emailButton, replica: ".ui-button" }],
    },
    {
      slug: "input",
      state: "large",
      reference: emailPage,
      replica: fixture(largeInput),
      parts: [{ name: "Input", reference: emailInput, replica: ".ui-input" }],
    },
    {
      slug: "input",
      state: "large-hover",
      reference: hovered(emailPage, emailInput),
      replica: hovered(fixture(largeInput), ".ui-input"),
      parts: [{ name: "Input", reference: emailInput, replica: ".ui-input" }],
    },
    {
      slug: "input",
      state: "large-focus-visible",
      reference: tabbed(emailPage, emailInput),
      replica: tabbed(fixture(largeInput), ".ui-input"),
      parts: [{ name: "Input", reference: emailInput, replica: ".ui-input" }],
    },
    {
      slug: "link",
      state: "rest",
      reference: loginPage,
      replica: fixture("/fixture/link?children=Sign%20up&href=%23"),
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link", ignore: ["height", "line-height"] }],
    },
    {
      slug: "link",
      state: "hover",
      reference: hovered(loginPage, signUp),
      replica: hovered(fixture("/fixture/link?children=Sign%20up&href=%23"), ".ui-link"),
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link", ignore: ["height", "line-height"] }],
    },
    {
      slug: "link",
      state: "focus-visible",
      reference: tabbed(loginPage, signUp),
      replica: tabbed(fixture("/fixture/link?children=Sign%20up&href=%23"), ".ui-link"),
      parts: [{ name: "Link", reference: signUp, replica: ".ui-link", ignore: ["height", "line-height"] }],
    },
  ],
} satisfies StyleTargets;
