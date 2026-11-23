import type { Step, StyleTargets } from "../lib/types.ts";

const app = "https://dashboard.stripe.com/$STRIPE_ACCOUNT/test";
const products = `${app}/products`;
const customers = `${app}/customers`;
const settingsUser = `${app}/settings/user`;
const themes = ["light" as const];
const inherited = ["color", "font-size", "font-weight", "line-height"];

const consent: Step[] = [
  { wait: 3000 },
  {
    evaluate:
      "document.querySelectorAll('button').forEach((button) => { if (button.textContent.trim() === 'Reject all') button.click(); })",
  },
  { wait: 500 },
];

const createMenu = "[data-testid=uab-trigger]";
const menuLayer = "[data-testid=popover-layer]:has([role=menu])";
const createProduct = "[data-testid=list-page-header-action-create-product]";
const addProduct = 'a[data-type=primary]:has-text("Add a product")';
const dialog = "[data-layer-type=dialog]";
const openCustomer: Step[] = [...consent, { click: 'text="Add customer"' }, { waitFor: dialog }, { wait: 600 }];
const spotlight = "#SpotlightPopover";
const settled: Step[] = [{ press: "Escape" }, { wait: 800 }, { evaluate: "window.__fidelityMotion.animations = []" }];

export default {
  style: "stripe",
  source: "Stripe Dashboard (sandbox), logged in",
  platform: "web",
  auth: true,
  login: "https://dashboard.stripe.com/login",
  env: ["STRIPE_ACCOUNT"],
  theme: { mode: "media" },
  targets: [
    {
      slug: "button",
      themes,
      state: "primary",
      reference: { url: products, setup: [...consent, { waitFor: addProduct }] },
      replica: { url: "/fixture/button?variant=primary&children=Add%20a%20product" },
      parts: [{ name: "Button", reference: addProduct, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "primary-hover",
      reference: { url: products, setup: [...consent, { waitFor: addProduct }] },
      replica: { url: "/fixture/button?variant=primary&children=Add%20a%20product" },
      force: ["hover"],
      parts: [{ name: "Button", reference: addProduct, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "secondary",
      reference: { url: products, setup: [...consent, { waitFor: createProduct }] },
      replica: { url: "/fixture/button?children=Create%20product" },
      parts: [{ name: "Button", reference: createProduct, replica: ".ui-button", ignore: ["padding-left", "padding-right"] }],
    },
    {
      slug: "button",
      themes,
      state: "secondary-hover",
      reference: { url: products, setup: [...consent, { waitFor: createProduct }] },
      replica: { url: "/fixture/button?children=Create%20product" },
      force: ["hover"],
      parts: [{ name: "Button", reference: createProduct, replica: ".ui-button", ignore: ["padding-left", "padding-right"] }],
    },
    {
      slug: "input",
      themes,
      state: "rest",
      reference: { url: customers, setup: openCustomer },
      replica: { url: "/fixture/input?placeholder=%40acmeinc" },
      parts: [{ name: "Input", reference: "input[data-testid=customer-stripe-profile-input]", replica: ".ui-input" }],
    },
    {
      slug: "checkbox",
      themes,
      state: "checked",
      reference: { url: customers, setup: openCustomer },
      replica: { url: "/fixture/checkbox?defaultChecked=true" },
      parts: [{ name: "Checkbox", reference: "#sameAsSuggestedCustomerEmailCheckbox", replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "checkbox",
      themes,
      state: "unchecked",
      reference: { url: customers, setup: openCustomer },
      replica: { url: "/fixture/checkbox" },
      parts: [{ name: "Checkbox", reference: "#sameAsBillingCheckbox", replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "dialog",
      themes,
      state: "open",
      reference: { url: customers, setup: openCustomer },
      replica: { setup: [{ click: "text=Remove member" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: dialog, replica: ".ui-dialog-popup", compareWidth: true, ignore: ["height", "display", "row-gap", "column-gap", "padding-top", "padding-right", "padding-bottom", "padding-left", ...inherited] }],
      motion: {
        part: "Popup",
        reference: [...settled, { click: 'text="Add customer"' }],
        replica: [...settled, { click: "text=Remove member" }],
        ignore: ["box-shadow", "opacity 250ms", "transform 700ms"],
      },
    },
    {
      slug: "tabs",
      themes,
      state: "rest",
      reference: { url: products, setup: [...consent, { waitFor: '[data-testid="secondary-nav-tab-products.allProducts"]' }] },
      parts: [
        { name: "Active", reference: '[data-testid="secondary-nav-tab-products.allProducts"]', replica: ".ui-tabs-tab[data-active]", ignore: ["margin-left"] },
        { name: "Tab", reference: '[data-testid="secondary-nav-tab-products.features"]', replica: ".ui-tabs-tab:not([data-active])" },
      ],
    },
    {
      slug: "badge",
      themes,
      state: "neutral",
      reference: { url: settingsUser, setup: [...consent, { waitFor: 'span[tabindex="0"]:has-text("Global setting")' }] },
      replica: { url: "/fixture/badge?variant=neutral&children=Global%20setting" },
      parts: [{ name: "Badge", reference: 'span[tabindex="0"]:has-text("Global setting")', replica: ".ui-badge", ignore: ["margin-top", "transform"] }],
    },
    {
      slug: "kbd",
      themes,
      state: "rest",
      reference: { url: products, setup: [...consent, { waitFor: createProduct }] },
      replica: { url: "/fixture/kbd?children=N" },
      parts: [{ name: "Kbd", reference: `${createProduct} span:text-is("N")`, replica: ".ui-kbd" }],
    },
    {
      slug: "avatar",
      themes,
      state: "small",
      reference: { url: products, setup: [...consent, { waitFor: "[data-testid=raw-account-avatar]" }] },
      replica: { url: "/fixture/avatar?size=small" },
      parts: [{ name: "Avatar", reference: "[data-testid=raw-account-avatar]", replica: ".ui-avatar", compareWidth: true, ignore: inherited }],
    },
    {
      slug: "link",
      themes,
      state: "primary",
      reference: { url: products, setup: [...consent, { waitFor: 'a[target=_blank]:has-text("Learn more about products")' }] },
      replica: { url: "/fixture/link?variant=primary&children=Learn%20more%20about%20products" },
      parts: [{ name: "Link", reference: 'a[target=_blank]:has-text("Learn more about products")', replica: ".ui-link", ignore: ["display", "height", "line-height"] }],
    },
    {
      slug: "empty",
      themes,
      state: "rest",
      reference: { url: products, setup: [...consent, { waitFor: '[data-list-view-table-scroll-container] div:text-is("Add your first test product")' }] },
      parts: [
        { name: "Title", reference: '[data-list-view-table-scroll-container] div:text-is("Add your first test product")', replica: ".ui-empty-title", ignore: ["margin-top", "margin-bottom"] },
        { name: "Icon", reference: "[data-list-view-table-scroll-container] svg >> nth=0", replica: ".ui-empty-icon", ignore: ["display"] },
      ],
    },
    {
      slug: "menu",
      themes,
      state: "open",
      reference: { url: products, setup: [...consent, { click: createMenu }, { waitFor: menuLayer }, { wait: 600 }, { mouse: [4, 400] }] },
      replica: { setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { mouse: [4, 400] }] },
      parts: [
        { name: "Popup", reference: menuLayer, replica: ".ui-menu-popup", ignore: ["height", "padding-top", "padding-bottom"] },
        { name: "Item", reference: `${menuLayer} [role=menuitem] >> nth=1`, replica: ".ui-menu-item:not([data-highlighted])", ignore: ["color"] },
      ],
      motion: {
        part: "Popup",
        reference: [...settled, { click: createMenu }],
        replica: [...settled, { click: "text=Account" }],
      },
    },
    {
      slug: "tooltip",
      themes,
      state: "open",
      reference: { url: products, setup: [...consent, { hover: createMenu }, { waitFor: "[role=tooltip]" }, { wait: 400 }] },
      replica: { setup: [{ hover: '.ui-button:has-text("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 400 }] },
      parts: [{ name: "Popup", reference: "[role=tooltip]", replica: ".ui-tooltip-popup" }],
    },
    {
      slug: "command-palette",
      themes,
      state: "open",
      reference: { url: products, setup: [...consent, { click: "[data-testid=suggestion-input]" }, { waitFor: spotlight }, { wait: 600 }] },
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: spotlight, replica: ".ui-command-palette", compareWidth: true, ignore: ["height", "display", "position", "flex-direction"] }],
      motion: {
        part: "Popup",
        reference: [...settled, { click: "[data-testid=suggestion-input]" }],
        replica: [...settled, { click: "text=Open command menu" }],
      },
    },
  ],
} satisfies StyleTargets;
