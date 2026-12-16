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
const team = `${app}/settings/team`;
const crumb = "[data-testid=breadcrumbs] a";
const crumbReady: Step[] = [...consent, { waitFor: crumb }];
const apikeys = `${app}/apikeys`;
const keysCard = '.Card-root:has-text("Building a new Stripe integration")';
const paymentMethods = `${app}/settings/payment_methods`;
const pmRow = "table tbody tr >> nth=0";
const pmCell = `${pmRow} >> td >> nth=1`;
const branding = `${app}/settings/branding`;
const toggleItem = (id: string) => `label.ToggleItem:has([data-testid=${id}-preview-toggle])`;
const toggleFrame = (id: string) => `${toggleItem(id)} .PressableCore`;
const toggleFill = (id: string) => `${toggleItem(id)} .ToggleItem-fill`;
const toggleReady: Step[] = [...consent, { waitFor: toggleItem("embedded") }];
const frameProps = ["height", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "border-top-width", "border-right-width", "border-bottom-width", "border-left-width", "border-top-style", "border-right-style", "border-bottom-style", "border-left-style", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "background-color", "box-shadow", "outline-color", "outline-style", "outline-width", "outline-offset"];
const paddings = ["padding-top", "padding-right", "padding-bottom", "padding-left"];
const textProps = [...inherited, "font-family", "letter-spacing", "transition", ...paddings];
const createSheet = `${products}?source=product_list&create=product`;
const sheet = "div[role=dialog]:has(textarea)";
const sheetReady: Step[] = [...consent, { waitFor: `${sheet} textarea` }, { wait: 800 }];
const description = `${sheet} textarea >> nth=0`;
const help: Step[] = [
  ...consent,
  { click: "[data-testid=universal-help-toolbar-button]" },
  { waitFor: "[data-testid=text-input-container]" },
  { wait: 1500 },
];
const composer = "[data-testid=text-input-container]";
const chip = "[data-testid=chat-option] >> nth=0";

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
      replica: { setup: [{ tabTo: ".ui-tabs-tab[data-selected]" }, { wait: 300 }] },
      parts: [{ name: "Active", reference: productsTab, replica: ".ui-tabs-tab[data-selected]", ignore: ["margin-left"] }],
    },
    {
      slug: "tabs",
      themes,
      state: "focus-pointer",
      reference: { url: products, setup: [...consent, { waitFor: productsTab }, { click: productsTab }, { wait: 600 }] },
      replica: { setup: [{ click: ".ui-tabs-tab[data-selected]" }, { wait: 600 }] },
      parts: [{ name: "Active", reference: productsTab, replica: ".ui-tabs-tab[data-selected]", ignore: ["margin-left"] }],
    },
    {
      slug: "link",
      themes,
      state: "focus-visible",
      reference: { url: products, setup: [...consent, { waitFor: learnMore }, { tabTo: learnMore }, { wait: 300 }] },
      replica: { url: "/fixture/link?variant=primary&href=%23&children=Learn%20more%20about%20products", setup: [{ tabTo: ".ui-link" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: learnMore, replica: ".ui-link", ignore: ["display", "height", "line-height"] }],
    },
    {
      slug: "menu",
      themes,
      state: "open-highlighted",
      reference: { url: products, setup: [...consent, { focus: createMenu }, { press: "Enter" }, { waitFor: menuLayer }, { wait: 600 }, { press: "ArrowDown" }, { wait: 300 }] },
      replica: { setup: [{ focus: '.ui-button:has-text("Account")' }, { press: "Enter" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }, { press: "ArrowDown" }, { wait: 300 }] },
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
        { name: "Active", reference: '[data-testid="secondary-nav-tab-products.allProducts"]', replica: ".ui-tabs-tab[data-selected]", ignore: ["margin-left"] },
        { name: "Tab", reference: '[data-testid="secondary-nav-tab-products.features"]', replica: ".ui-tabs-tab:not([data-selected])" },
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
    {
      slug: "breadcrumbs",
      themes,
      state: "rest",
      reference: { url: team, setup: crumbReady },
      parts: [
        { name: "Root", reference: "[data-testid=breadcrumbs]", replica: ".ui-breadcrumbs >> nth=0", ignore: ["height"] },
        { name: "Link", reference: crumb, replica: ".ui-breadcrumbs-link >> nth=0" },
      ],
    },
    {
      slug: "breadcrumbs",
      themes,
      state: "hover",
      reference: { url: team, setup: [...crumbReady, { hover: crumb }, { wait: 400 }] },
      replica: { setup: [{ hover: ".ui-breadcrumbs-link >> nth=0" }, { wait: 400 }] },
      parts: [{ name: "Link", reference: crumb, replica: ".ui-breadcrumbs-link >> nth=0" }],
    },
    {
      slug: "breadcrumbs",
      themes,
      state: "focus-visible",
      reference: { url: team, setup: [...crumbReady, { tabTo: crumb }, { wait: 300 }] },
      replica: { setup: [{ tabTo: ".ui-breadcrumbs-link >> nth=0" }, { wait: 300 }] },
      parts: [{ name: "Link", reference: crumb, replica: ".ui-breadcrumbs-link >> nth=0" }],
    },
    {
      slug: "card",
      themes,
      state: "rest",
      reference: { url: apikeys, setup: [...consent, { waitFor: keysCard }] },
      replica: { url: "/fixture/card" },
      parts: [{ name: "Card", reference: keysCard, replica: ".ui-card", ignore: ["height", ...paddings, "row-gap", "column-gap", "display", "flex-direction"] }],
    },
    {
      slug: "separator",
      themes,
      state: "rest",
      reference: { url: radar, setup: [...consent, { waitFor: screeningRow }] },
      replica: { url: "/fixture/separator" },
      parts: [{ name: "Separator", reference: `${screening} >> span[role=separator]`, replica: ".ui-separator" }],
    },
    {
      slug: "table",
      themes,
      state: "rest",
      reference: { url: paymentMethods, setup: [...consent, { waitFor: pmRow }] },
      parts: [
        { name: "Table", reference: "table >> nth=0", replica: ".ui-table", ignore: ["height"] },
        { name: "Header row", reference: "table thead tr >> nth=0", replica: ".ui-table-header .ui-table-row" },
        { name: "Head", reference: "table thead th >> nth=1", replica: ".ui-table-head >> nth=0", ignore: [...paddings, "height", "font-size", "font-weight", "font-feature-settings"] },
        { name: "Head content", reference: "table thead th >> nth=1 >> [role=button]", replica: ".ui-table-head >> nth=0", ignore: ["height", ...frameProps.slice(1)] },
        { name: "Head strut", reference: "table thead th >> nth=1 >> [role=button]::before", replica: ".ui-table-head >> nth=0::before" },
        { name: "Row", reference: pmRow, replica: ".ui-table-body .ui-table-row" },
        { name: "Cell", reference: pmCell, replica: ".ui-table-cell >> nth=0", ignore: [...paddings, "height", "font-feature-settings"] },
        { name: "Cell content", reference: `${pmCell} >> a`, replica: ".ui-table-cell >> nth=0", ignore: ["height", ...frameProps.slice(1)] },
        { name: "Cell strut", reference: `${pmCell} >> a::before`, replica: ".ui-table-cell >> nth=0::before" },
      ],
    },
    {
      slug: "toggle",
      themes,
      state: "rest",
      reference: { url: branding, setup: toggleReady },
      replica: { url: "/fixture/toggle?children=Embedded" },
      parts: [
        { name: "Frame", reference: toggleFrame("embedded"), replica: ".ui-toggle", ignore: textProps },
        { name: "Fill", reference: toggleFill("embedded"), replica: ".ui-toggle", ignore: [...frameProps, "min-height"] },
      ],
    },
    {
      slug: "toggle",
      themes,
      state: "pressed",
      reference: { url: branding, setup: toggleReady },
      replica: { url: "/fixture/toggle?children=Stripe-hosted&defaultPressed=true" },
      parts: [
        { name: "Frame", reference: toggleFrame("hosted"), replica: ".ui-toggle", ignore: textProps },
        { name: "Fill", reference: toggleFill("hosted"), replica: ".ui-toggle", ignore: [...frameProps, "min-height"] },
      ],
    },
    {
      slug: "toggle",
      themes,
      state: "hover",
      reference: { url: branding, setup: [...toggleReady, { hover: toggleItem("embedded") }, { wait: 400 }] },
      replica: { url: "/fixture/toggle?children=Embedded", setup: [{ hover: ".ui-toggle" }, { wait: 400 }] },
      parts: [
        { name: "Frame", reference: toggleFrame("embedded"), replica: ".ui-toggle", ignore: textProps },
        { name: "Fill", reference: toggleFill("embedded"), replica: ".ui-toggle", ignore: [...frameProps, "min-height"] },
      ],
    },
    {
      slug: "toggle",
      themes,
      state: "focus-visible",
      reference: { url: branding, setup: [...toggleReady, { tabTo: "[data-testid=embedded-preview-toggle]" }, { wait: 300 }] },
      replica: { url: "/fixture/toggle?children=Embedded", setup: [{ tabTo: ".ui-toggle" }, { wait: 300 }] },
      parts: [{ name: "Frame", reference: toggleFrame("embedded"), replica: ".ui-toggle", ignore: textProps }],
    },
    {
      slug: "toggle-group",
      themes,
      state: "rest",
      reference: { url: branding, setup: toggleReady },
      replica: { url: "/fixture/toggle-group?items=Stripe-hosted,Embedded&pressed=Stripe-hosted" },
      parts: [{ name: "Group", reference: `div:has(> ${toggleItem("embedded")})`, replica: ".ui-toggle-group-group", ignore: ["height"] }],
    },
    {
      slug: "drawer",
      themes,
      state: "open",
      reference: { url: createSheet, setup: sheetReady },
      replica: { setup: [{ click: "text=File details" }, { waitFor: ".ui-drawer-popup" }, { wait: 800 }] },
      parts: [{ name: "Popup", reference: sheet, replica: ".ui-drawer-popup", ignore: ["height", "display", "flex-direction", ...paddings, "row-gap", "column-gap", "transition"] }],
    },
    {
      slug: "textarea",
      themes,
      state: "rest",
      reference: { url: createSheet, setup: sheetReady },
      replica: { url: "/fixture/textarea?rows=3" },
      parts: [{ name: "Textarea", reference: description, replica: ".ui-textarea" }],
    },
    {
      slug: "textarea",
      themes,
      state: "focus-visible",
      reference: { url: createSheet, setup: [...sheetReady, { tabTo: description }, { wait: 400 }] },
      replica: { url: "/fixture/textarea?rows=3", setup: [{ tabTo: ".ui-textarea" }, { wait: 400 }] },
      parts: [{ name: "Textarea", reference: description, replica: ".ui-textarea" }],
    },
    {
      slug: "label",
      themes,
      state: "rest",
      reference: { url: createSheet, setup: sheetReady },
      replica: { url: "/fixture/label?children=Description" },
      parts: [{ name: "Label", reference: `${sheet} label:has-text("Description") >> nth=0`, replica: ".ui-label", ignore: ["display", "align-items"] }],
    },
    {
      slug: "prompt-input",
      themes,
      state: "rest",
      reference: { url: products, setup: help },
      parts: [
        { name: "Composer", reference: composer, replica: ".ui-prompt-input >> nth=0", ignore: ["height"] },
        { name: "Field", reference: "[data-testid=text-input]", replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "prompt-input",
      themes,
      state: "focus",
      reference: { url: products, setup: [...help, { focus: "[data-testid=text-input]" }, { wait: 500 }] },
      replica: { setup: [{ focus: ".ui-prompt-input-textarea >> nth=0" }, { wait: 500 }] },
      parts: [
        { name: "Composer", reference: composer, replica: ".ui-prompt-input >> nth=0", ignore: ["height"] },
        { name: "Field", reference: "[data-testid=text-input]", replica: ".ui-prompt-input-textarea >> nth=0", ignore: ["height"] },
      ],
    },
    {
      slug: "suggestion",
      themes,
      state: "rest",
      reference: { url: products, setup: help },
      parts: [{ name: "Chip", reference: chip, replica: ".ui-suggestion >> nth=0" }],
    },
    {
      slug: "suggestion",
      themes,
      state: "hover",
      reference: { url: products, setup: help },
      force: ["hover"],
      parts: [{ name: "Chip", reference: chip, replica: ".ui-suggestion >> nth=0" }],
    },
  ],
} satisfies StyleTargets;
