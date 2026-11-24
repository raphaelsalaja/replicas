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
const productsTab = '[data-testid="secondary-nav-tab-products.allProducts"]';
const learnMore = 'a[target=_blank]:has-text("Learn more about products")';
const radar = `${app}/settings/radar`;
const radarPage = "[data-testid=radar-settings-page]";
const screening = `${radarPage} section >> nth=0`;
const screeningRow = `${screening} >> span[role=separator] + div`;
const spec = (value: object) => encodeURIComponent(JSON.stringify(value));
const settingsPage = `/fixture/settings?spec=${spec({
  width: 960,
  sections: [
    {
      title: "Subscription fraud screening",
      rows: [
        {
          label: "Skip fraud screening after consecutive Billing renewal cycles",
          hint: "Screening all renewals.",
          control: { type: "button", label: "Manage screening" },
        },
      ],
    },
  ],
})}`;
const navLink = (id: string) => `[data-testid=primary-nav-item-link-${id}]`;
const navItem = (id: string) => `[data-testid=core-nav-item-${id}]`;
const layoutPage = `/fixture/settings-layout?spec=${spec({
  height: 600,
  title: "Customers",
  nav: [
    { items: ["Home", "Balances", "Transactions", "Customers", "Product catalog"].map((label) => ({ label, active: label === "Customers" })) },
    { label: "Shortcuts", items: [{ label: "Apps overview" }, { label: "Terminal" }, { label: "Radar" }] },
  ],
  sections: [],
})}`;
const layoutItem = (label: string) => `.ui-settings-layout-nav-item:text-is("${label}")`;
const navReady: Step[] = [...consent, { waitFor: navLink("customers") }];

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
      slug: "settings",
      themes,
      state: "radar",
      reference: { url: radar, setup: [...consent, { waitFor: screeningRow }] },
      replica: { url: settingsPage },
      parts: [
        { name: "Root", reference: radarPage, replica: ".ui-settings", ignore: ["height"] },
        { name: "Section", reference: screening, replica: ".ui-settings-section >> nth=0", ignore: ["height"] },
        { name: "Section title", reference: `${screening} >> h2`, replica: ".ui-settings-title >> nth=0" },
        { name: "Separator", reference: `${screening} >> span[role=separator]`, replica: ".ui-settings-group >> nth=0::before" },
        { name: "Row", reference: screeningRow, replica: ".ui-settings-row >> nth=0", ignore: ["height"] },
        { name: "Text", reference: `${screeningRow} > div >> nth=0`, replica: ".ui-settings-text >> nth=0", ignore: ["height"] },
        { name: "Label", reference: `${screeningRow} h3`, replica: ".ui-settings-label >> nth=0" },
        { name: "Hint", reference: `${screeningRow} p`, replica: ".ui-settings-hint >> nth=0" },
      ],
    },
    {
      slug: "settings-layout",
      themes,
      state: "customers",
      reference: { url: customers, setup: navReady },
      replica: { url: layoutPage },
      parts: [
        { name: "Nav", reference: "#primary-nav", replica: ".ui-settings-layout-nav", ignore: ["height"] },
        { name: "Nav group", reference: "#shortcuts-nav", replica: ".ui-settings-layout-nav-group >> nth=1", ignore: ["height"] },
        { name: "Nav label", reference: "[data-testid=shortcuts-nav]", replica: ".ui-settings-layout-nav-label" },
        { name: "Nav item", reference: navLink("balances"), replica: layoutItem("Balances") },
        { name: "Nav item strut", reference: `${navLink("balances")}::before`, replica: `${layoutItem("Balances")}::before` },
        { name: "Nav item surface", reference: `${navItem("balances")}::before`, replica: `${layoutItem("Balances")}::after` },
        { name: "Active", reference: navLink("customers"), replica: layoutItem("Customers") },
        { name: "Active text", reference: `${navLink("customers")} span:text-is("Customers")`, replica: layoutItem("Customers"), ignore: ["height", "padding-top", "padding-bottom", "row-gap", "column-gap", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "box-shadow", "transition", "align-items"] },
        { name: "Title", reference: "h1 >> nth=0", replica: ".ui-settings-layout-title" },
      ],
    },
    {
      slug: "settings-layout",
      themes,
      state: "nav-hover",
      reference: { url: customers, setup: [...navReady, { hover: navLink("balances") }, { wait: 400 }] },
      replica: { url: layoutPage, setup: [{ hover: layoutItem("Balances") }, { wait: 400 }] },
      parts: [
        { name: "Nav item", reference: navLink("balances"), replica: layoutItem("Balances") },
        { name: "Nav item surface", reference: `${navItem("balances")}::before`, replica: `${layoutItem("Balances")}::after` },
      ],
    },
    {
      slug: "settings-layout",
      themes,
      state: "nav-focus-visible",
      reference: { url: customers, setup: [...navReady, { tabTo: navLink("balances") }, { wait: 300 }] },
      replica: { url: layoutPage, setup: [{ tabTo: layoutItem("Balances") }, { wait: 300 }] },
      parts: [
        { name: "Nav item", reference: navLink("balances"), replica: layoutItem("Balances") },
        { name: "Nav item surface", reference: `${navItem("balances")}::before`, replica: `${layoutItem("Balances")}::after` },
      ],
    },
    {
      slug: "settings-layout",
      themes,
      state: "nav-focus-pointer",
      reference: { url: customers, setup: [...navReady, { click: navLink("customers") }, { wait: 1500 }, { mouse: [700, 500] }, { wait: 300 }] },
      replica: { url: layoutPage, setup: [{ click: layoutItem("Customers") }, { wait: 300 }, { mouse: [700, 500] }, { wait: 300 }] },
      parts: [
        { name: "Active", reference: navLink("customers"), replica: layoutItem("Customers") },
        { name: "Active surface", reference: `${navItem("customers")}::before`, replica: `${layoutItem("Customers")}::after` },
      ],
    },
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
      slug: "button",
      themes,
      state: "primary-focus-visible",
      reference: { url: products, setup: [...consent, { waitFor: addProduct }, { tabTo: addProduct }, { wait: 300 }] },
      replica: { url: "/fixture/button?variant=primary&children=Add%20a%20product", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: addProduct, replica: ".ui-button" }],
    },
    {
      slug: "button",
      themes,
      state: "secondary-focus-visible",
      reference: { url: products, setup: [...consent, { waitFor: createProduct }, { tabTo: createProduct }, { wait: 300 }] },
      replica: { url: "/fixture/button?children=Create%20product", setup: [{ tabTo: ".ui-button" }, { wait: 300 }] },
      parts: [{ name: "Button", reference: createProduct, replica: ".ui-button", ignore: ["padding-left", "padding-right"] }],
    },
    {
      slug: "input",
      themes,
      state: "focus-visible",
      reference: { url: customers, setup: [...openCustomer, { tabTo: "input[data-testid=customer-stripe-profile-input]" }, { wait: 300 }] },
      replica: { url: "/fixture/input?placeholder=%40acmeinc", setup: [{ tabTo: ".ui-input" }, { wait: 300 }] },
      parts: [{ name: "Input", reference: "input[data-testid=customer-stripe-profile-input]", replica: ".ui-input" }],
    },
    {
      slug: "tabs",
      themes,
      state: "focus-visible",
      reference: { url: products, setup: [...consent, { waitFor: productsTab }, { tabTo: productsTab }, { wait: 300 }] },
      replica: { setup: [{ tabTo: ".ui-tabs-tab[data-active]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: productsTab, replica: ".ui-tabs-tab[data-active]", ignore: ["margin-left"] }],
    },
    {
      slug: "tabs",
      themes,
      state: "focus-pointer",
      reference: { url: products, setup: [...consent, { waitFor: productsTab }, { click: productsTab }, { wait: 600 }] },
      replica: { setup: [{ click: ".ui-tabs-tab[data-active]" }, { wait: 600 }] },
      parts: [{ name: "Active", reference: productsTab, replica: ".ui-tabs-tab[data-active]", ignore: ["margin-left"] }],
    },
    {
      slug: "link",
      themes,
      state: "focus-visible",
      reference: { url: products, setup: [...consent, { waitFor: learnMore }, { tabTo: learnMore }, { wait: 300 }] },
      replica: { url: "/fixture/link?variant=primary&children=Learn%20more%20about%20products", setup: [{ tabTo: ".ui-link" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: learnMore, replica: ".ui-link", ignore: ["display", "height", "line-height"] }],
    },
    {
      slug: "menu",
      themes,
      state: "open-highlighted",
      reference: { url: products, setup: [...consent, { focus: createMenu }, { press: "Enter" }, { waitFor: menuLayer }, { wait: 600 }, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [{ focus: "text=Account" }, { press: "Enter" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { press: "ArrowDown" }, { wait: 300 }] },
      parts: [{ name: "Highlighted", reference: `${menuLayer} [role=menuitem]:focus`, replica: ".ui-menu-item[data-highlighted]", ignore: ["color"] }],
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
      slug: "checkbox",
      themes,
      state: "checked-focus-visible",
      reference: { url: customers, setup: [...openCustomer, { wait: 2000 }, { tabTo: "#sameAsSuggestedCustomerEmailCheckbox" }, { wait: 300 }] },
      replica: { url: "/fixture/checkbox?defaultChecked=true", setup: [{ tabTo: ".ui-checkbox" }, { wait: 300 }] },
      parts: [{ name: "Checkbox", reference: "#sameAsSuggestedCustomerEmailCheckbox", replica: ".ui-checkbox", ignore: inherited }],
    },
    {
      slug: "checkbox",
      themes,
      state: "unchecked-focus-visible",
      reference: { url: customers, setup: [...openCustomer, { wait: 2000 }, { tabTo: "#sameAsBillingCheckbox" }, { wait: 300 }] },
      replica: { url: "/fixture/checkbox", setup: [{ tabTo: ".ui-checkbox" }, { wait: 300 }] },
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
