import type { Step, StyleTargets, Target } from "../lib/types.ts";

const admin = "https://admin.shopify.com/store/$SHOPIFY_STORE";
const products = `${admin}/products`;
const create = `${admin}/products/new`;
const general = `${admin}/settings/general`;
const customers = `${admin}/customers`;
const checkout = `${admin}/settings/checkout`;
const notifications = `${admin}/settings/notifications`;

const mask: Step = {
  evaluate: `(() => {
    const store = document.title.split(" · ")[0];
    window.__owner ||= document.querySelector("button[aria-controls]:has(s-avatar)")?.getAttribute("aria-label") ?? "";
    const owner = window.__owner;
    const swap = (s) => {
      let t = s;
      if (owner.length > 2) t = t.split(owner).join("Owner");
      if (store.length > 2) t = t.split(store).join("Store");
      return t.replace(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g, "owner@example.com").replace(/[a-z0-9-]+\\.myshopify\\.com/g, "store.myshopify.com");
    };
    const walk = (root) => {
      const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = it.nextNode(); n; n = it.nextNode()) {
        const v = swap(n.nodeValue);
        if (v !== n.nodeValue) n.nodeValue = v;
      }
      for (const el of root.querySelectorAll("*")) {
        for (const a of ["aria-label", "alt", "title"]) {
          const v = el.getAttribute(a);
          if (v && swap(v) !== v) el.setAttribute(a, swap(v));
        }
        if (owner && el.getAttribute("initials") === owner.split(/\\s+/).map((w) => w[0]).join("").toUpperCase()) {
          el.setAttribute("initials", "OW");
          el.removeAttribute("src");
        }
        if (el.shadowRoot) walk(el.shadowRoot);
      }
    };
    walk(document.body);
  })()`,
};

const uncheck = `(() => {
  const find = (root) => {
    for (const el of root.querySelectorAll("*")) {
      if (el.matches('s-internal-switch[label="Inventory tracked"]')) return el;
      const hit = el.shadowRoot && find(el.shadowRoot);
      if (hit) return hit;
    }
  };
  find(document).shadowRoot.querySelector("input").checked = false;
})()`;

const page = (url: string, ready: string, steps: Step[] = []) => ({ url, setup: [{ waitFor: ready }, ...steps, { wait: 600 }, mask] });

const addProduct = 's-internal-button[data-component-extra-action="AddProduct"] a.button';
const importButton = 's-internal-button[data-component-extra-action="ImportProduct"] button.button';
const viewBenefits = 's-internal-button[variant="tertiary"]:has-text("View benefits") button.button';
const title = 's-internal-text-field[name="title"] div.input-wrapper';
const storeMenu = "button[aria-controls]:has(s-avatar)";
const addCustomer = 's-internal-button[variant="primary"]:has-text("Add customer")';
const addDefinition = 's-internal-button[variant="secondary"]:has-text("Add definition")';
const shopLink = 's-internal-link[href="https://www.shopify.com/shop"] a.link';
const inventorySwitch = 's-internal-switch[label="Inventory tracked"]';
const contactChoice = 's-choice-list[name="customerContactMethod"]';

const adminTokens = {
  "--p-font-feature-settings": `"calt" on, "ss03" on, "cv09" on, "cv02" on, "cv03" on, "cv04" on`,
  "--p-color-switch-track": "#ddd",
  "--p-color-switch-thumb": "#fff",
  "--p-color-switch-track-border": "#0000",
  "--p-color-switch-track-engaged": "#ddd",
  "--p-color-switch-thumb-engaged": "#fff",
  "--p-color-switch-track-border-engaged": "#0000",
  "--p-color-switch-track-hover": "#d0d0d0",
  "--p-color-switch-track-engaged-hover": "#d0d0d0",
  "--p-color-switch-track-active": "#c0c0c0",
  "--p-color-switch-track-checked": "#101010",
  "--p-color-switch-thumb-checked": "#fff",
  "--p-color-switch-track-checked-hover": "#0a0a0a",
  "--p-color-switch-track-checked-engaged-hover": "#0a0a0a",
  "--p-color-switch-track-disabled": "#00000008",
  "--p-color-switch-thumb-disabled": "#fff",
  "--p-shadow-switch-track":
    "inset 0rem 0rem 0rem .03125rem #00000005, 0rem 0rem 0rem .0625rem #ffffff8c, 0rem .0625rem 0rem 0rem #fff, 0rem 0rem .5rem 0rem #00000005, inset 0rem .0625rem .125rem 0rem #00000005",
  "--p-shadow-switch-thumb": "0 .0625rem .0625rem -.03125rem #0000000f, 0 .125rem .125rem -.0625rem #0000000f, 0 .25rem .25rem -.125rem #0000000f, 0 .125rem .5rem 0 #0000000f",
};
const rootTokens = Object.entries(adminTokens)
  .map(([name, value]) => `${name}:${value}`)
  .join(";");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.shopify.com/static/fonts/shopifyinter/v0/styles.css">
<script src="https://cdn.shopify.com/shopifycloud/polaris-2.0.js"></script>
<style>:root{${rootTokens}}body{margin:0;padding:24px;background:#f1f1f1;font-feature-settings:var(--p-font-feature-settings)}.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:16px}</style>
</head>
<body>
<s-page heading="Products">
<s-section>
<div class="row">
<s-button variant="primary" id="b-primary">Save</s-button>
<s-button variant="primary" tone="critical" id="b-critical">Delete</s-button>
<s-button variant="secondary" tone="critical" id="b-critical-secondary">Delete</s-button>
<s-press-button id="pb-off">Bold</s-press-button>
<s-press-button pressed id="pb-on">Bold</s-press-button>
</div>
<div class="row">
<s-badge tone="info" id="badge-info">Info</s-badge>
<s-badge tone="success" id="badge-success">Active</s-badge>
<s-badge tone="caution" id="badge-caution">Caution</s-badge>
<s-badge tone="warning" id="badge-warning">Unfulfilled</s-badge>
<s-badge tone="critical" id="badge-critical">Overdue</s-badge>
<s-spinner id="spinner"></s-spinner>
</div>
<div class="row">
<s-switch label="Track quantity" id="s-off"></s-switch>
<s-choice-list label="Fulfillment" id="radio"><s-choice value="a" selected>Ship</s-choice><s-choice value="b">Pickup</s-choice></s-choice-list>
</div>
<div class="row">
<s-text-area label="Description" placeholder="Describe" rows="3" id="f-area"></s-text-area>
<s-progress value="48" max="100" id="progress"></s-progress>
</div>
<s-banner heading="Order archived" tone="info" id="banner-info">This order was archived.</s-banner>
<s-banner heading="Payment captured" tone="success" id="banner-success">The payment was captured.</s-banner>
<s-banner heading="Shipping rates" tone="warning" id="banner-warning">Some rates could not load.</s-banner>
<s-banner heading="Failed" tone="critical" id="banner-critical">The store could not be saved.</s-banner>
<div class="row">
<s-text-field label="Weight" prefix="≈" suffix="kg" details="Used to calculate shipping" id="f-affix"></s-text-field>
<s-number-field label="Quantity" value="3" id="f-number"></s-number-field>
<s-choice-list label="Notifications" multiple id="f-multi"><s-choice value="a" selected>Email</s-choice><s-choice value="b">SMS</s-choice></s-choice-list>
</div>
<div class="row">
<s-button commandFor="f-modal" id="f-open">Discard</s-button>
</div>
<s-modal id="f-modal" heading="Discard changes?" size="small"><s-paragraph>Changes will be lost.</s-paragraph><s-button slot="primary-action" variant="primary" tone="critical">Discard</s-button><s-button slot="secondary-actions">Cancel</s-button></s-modal>
<s-table id="f-page" paginate hasNextPage hasPreviousPage><s-table-header-row><s-table-header>Product</s-table-header></s-table-header-row><s-table-body><s-table-row><s-table-cell>Shirt</s-table-cell></s-table-row></s-table-body></s-table>
</s-section>
</s-page>
</body>
</html>`;

const harness = `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
const themes = ["light" as const];
const ready = { waitFor: "#b-primary button.button" };
const runtime = { url: harness, setup: [ready, { wait: 500 }] };
// Polaris runs its animations inside shadow roots, which document.getAnimations() doesn't reach.
const still =
  "(function hold(root) { root.getAnimations().forEach((animation) => { try { animation.pause(); animation.playbackRate = 0; animation.currentTime = 0; } catch {} }); root.querySelectorAll('*').forEach((el) => el.shadowRoot && hold(el.shadowRoot)); })(document)";
const content = ["width", "height"];
const inner = ["min-height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap"];
const padding = ["padding-top", "padding-right", "padding-bottom", "padding-left"];
const radius = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "corner-shape"];

type Ref = { url: string; setup: Step[] };

const button = (state: string, ref: Ref, host: string, query: string, fill = false): Target[] => {
  const url = `/fixture/button?${query}`;
  const selector = `${host} :is(a, button).button:visible`;
  const parts = fill
    ? [
        { name: "Button", reference: selector, replica: ".ui-button", ignore: ["background-color", "box-shadow"] },
        { name: "Fill", reference: `${host} span.fill:visible`, replica: ".ui-button", ignore: [...inner, "transform", "color"] },
      ]
    : [{ name: "Button", reference: selector, replica: ".ui-button" }];
  return [
    { slug: "button", state, themes, reference: ref, replica: { url }, parts },
    {
      slug: "button",
      state: `${state}-hover`,
      themes,
      reference: { url: ref.url, setup: [...ref.setup, { hover: selector }, { wait: 600 }] },
      replica: { url, setup: [{ hover: ".ui-button" }, { wait: 600 }] },
      parts,
    },
  ];
};

const badge = (tone: string, ref: Ref = runtime, host = `#badge-${tone}`): Target => ({
  slug: "badge",
  state: tone,
  themes,
  reference: ref,
  replica: { url: `/fixture/badge?variant=${tone}&children=Label` },
  parts: [{ name: "Badge", reference: `${host} div.badge`, replica: ".ui-badge" }],
});

const banner = (tone: string, ref: Ref = runtime, host = `#banner-${tone}`): Target => ({
  slug: "banner",
  state: tone,
  themes,
  reference: ref,
  // The harness banners carry Polaris's tone icon, so their replicas do too.
  replica: { url: ref === runtime ? `/fixture/banner?specimen=${tone[0].toUpperCase()}${tone.slice(1)}Banner` : `/fixture/banner?variant=${tone}` },
  parts: [
    { name: "Banner", reference: `${host} div.banner`, replica: ".ui-banner", ignore: [...content, ...padding] },
    { name: "Body", reference: `${host} div.body`, replica: ".ui-banner", ignore: [...content, "background-color", ...radius, "row-gap", "column-gap"] },
    ...(ref === runtime ? [{ name: "Title", reference: `${host} div.banner h2`, replica: ".ui-banner-title", ignore: content }] : []),
  ],
});

const productsPage = page(products, addProduct);
const createPage = page(create, title);
const generalPage = page(general, viewBenefits);
const customersPage = page(customers, `${addCustomer} button.button:visible`);
const checkoutPage = page(checkout, `${contactChoice} input.radio`);
const notificationsPage = page(notifications, 's-internal-banner[tone="info"] div.banner');

const spec = (value: unknown) => encodeURIComponent(JSON.stringify(value));
const sections = [
  {
    title: "Business details",
    description: "Business entity used for financial products, markets, apps, and taxes in this shop",
    rows: [{ label: "Store - entity", hint: "Ireland" }],
  },
  {
    title: "Store contact details",
    rows: [
      { label: "Store", hint: "owner@example.com · No phone number" },
      { label: "Store address", hint: "Ireland" },
    ],
  },
  { title: "Store defaults", rows: [{ label: "Currency display", hint: "To manage the currencies customers see, go to Markets" }] },
];
const settings = `/fixture/settings?spec=${spec({ width: 784, sections })}`;
const layout = `/fixture/settings-layout?spec=${spec({
  height: 720,
  title: "My Store",
  nav: [{ items: ["General", "Plan", "Billing", "Users", "Payments", "Checkout"].map((label) => ({ label, active: label === "General" || undefined })) }],
  sections: sections.slice(0, 1),
})}`;
const navLink = (path: string) => `nav[aria-label="Shop settings menu"] a[href$="/settings/${path}"]`;
const navItem = (name: string) => `.ui-settings-layout-nav-item:has-text("${name}")`;
const nthSection = (n: number) => `.ui-settings-section:nth-child(${n})`;
const labelWeight = ["font-weight"];
const unitSelect = 's-internal-select[name="currency.unitSystem"]';
const offCheckbox = ".Polaris-Checkbox:has(input:not(:checked))";
const pages = "/fixture/pagination?page=4&pageCount=12";
const previous = "#f-page button.pagination-button >> nth=0";
const tab = (ref: Ref, host: string): Ref => ({ url: ref.url, setup: [...ref.setup, { tabTo: host }, { wait: 300 }] });
const tabReplica = (url: string, selector: string) => ({ url, setup: [{ tabTo: selector }, { wait: 300 }] });

export default {
  style: "shopify",
  source: `Shopify admin (${admin})`,
  platform: "web",
  auth: true,
  login: "https://accounts.shopify.com/lookup",
  env: ["SHOPIFY_STORE"],
  theme: { mode: "media" },
  targets: [
    {
      slug: "settings",
      state: "rest",
      themes,
      reference: generalPage,
      replica: { url: settings },
      parts: [
        { name: "Header", reference: "#business-details div.header-inline-start", replica: `${nthSection(1)} .ui-settings-header` },
        { name: "Title", reference: "#business-details h2.heading", replica: `${nthSection(1)} .ui-settings-title` },
        { name: "Description", reference: "#business-details div.section-subheading", replica: `${nthSection(1)} .ui-settings-description` },
        { name: "Group", reference: "#store-details section.level-2", replica: `${nthSection(2)} .ui-settings-group` },
        { name: "Row", reference: '#store-details [role="listitem"]:last-child [class*="SettingsItem__wrapper"]', replica: `${nthSection(2)} .ui-settings-row:last-child` },
        { name: "First row", reference: '#store-details [role="listitem"]:first-child [class*="SettingsItem__wrapper"]', replica: `${nthSection(2)} .ui-settings-row:first-child` },
        { name: "Single row", reference: '#currency [role="listitem"] [class*="SettingsItem__wrapper"]', replica: `${nthSection(3)} .ui-settings-row` },
        { name: "Divider", reference: '#store-details [class*="_ListDivider"] hr', replica: `${nthSection(2)} .ui-settings-row:last-child::before` },
        { name: "Label", reference: '#currency [role="listitem"] span.Polaris-Text--root', replica: `${nthSection(3)} .ui-settings-label` },
        { name: "Hint", reference: '#currency [class*="SettingsItem__Subtitle"]', replica: `${nthSection(3)} .ui-settings-hint`, ignore: ["height"] },
      ],
    },
    {
      slug: "settings-layout",
      state: "rest",
      themes,
      reference: generalPage,
      replica: { url: layout },
      parts: [
        { name: "Nav", reference: 'nav[aria-label="Shop settings menu"]', replica: ".ui-settings-layout-nav", ignore: ["height", "padding-top", "padding-bottom"] },
        { name: "NavItem content", reference: `${navLink("plan")} > div`, replica: navItem("Plan"), ignore: labelWeight },
        { name: "Panel", reference: "main#AppFrameMain", replica: ".ui-settings-layout-content", ignore: ["height", ...padding, "transition"] },
        { name: "Column", reference: "s-internal-page div.page-content", replica: ".ui-settings-layout-content > .ui-settings", ignore: ["height"] },
        { name: "Title", reference: "s-internal-page h1.page-heading", replica: ".ui-settings-layout-title" },
      ],
    },
    {
      slug: "settings-layout",
      state: "item-focus-visible",
      themes,
      reference: { url: general, setup: [...generalPage.setup, { tabTo: navLink("plan") }, { wait: 300 }] },
      replica: { url: layout, setup: [{ tabTo: navItem("Plan") }, { wait: 300 }] },
      parts: [{ name: "NavItem content", reference: `${navLink("plan")} > div`, replica: navItem("Plan"), ignore: labelWeight }],
    },
    {
      slug: "settings-layout",
      state: "item-active",
      themes,
      reference: generalPage,
      replica: { url: layout },
      parts: [{ name: "NavItem content", reference: `${navLink("general")} > div`, replica: navItem("General"), ignore: labelWeight }],
    },
    ...button("primary", customersPage, addCustomer, "variant=primary&children=Add%20customer"),
    {
      slug: "button",
      state: "primary-focus-visible",
      themes,
      reference: tab(customersPage, addCustomer),
      replica: tabReplica("/fixture/button?variant=primary&children=Add%20customer", ".ui-button"),
      parts: [{ name: "Button", reference: `${addCustomer} :is(a, button).button:visible`, replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "primary-focus-pointer",
      themes,
      reference: { url: harness, setup: [ready, { wait: 500 }, { click: "#b-primary button.button" }, { mouse: [4, 4] }, { wait: 400 }] },
      replica: { url: "/fixture/button?variant=primary&children=Save", setup: [{ click: ".ui-button" }, { mouse: [4, 4] }, { wait: 400 }] },
      parts: [{ name: "Button", reference: "#b-primary button.button", replica: ".ui-button" }],
    },
    {
      slug: "button",
      state: "critical-focus-visible",
      themes,
      reference: tab(runtime, "#b-critical"),
      replica: tabReplica("/fixture/button?variant=critical&children=Delete", ".ui-button"),
      parts: [{ name: "Button", reference: "#b-critical button.button", replica: ".ui-button" }],
    },
    {
      slug: "toggle",
      state: "off-focus-visible",
      themes,
      reference: tab(runtime, "#pb-off"),
      replica: tabReplica("/fixture/toggle?children=Bold", ".ui-toggle"),
      parts: [
        { name: "Toggle", reference: "#pb-off button.button", replica: ".ui-toggle", ignore: ["background-color", "outline-style", "outline-width", "outline-color"] },
        { name: "Fill", reference: "#pb-off span.fill", replica: ".ui-toggle", ignore: [...inner, "transform", "color", "outline-style", "outline-width", "outline-color", "outline-offset"] },
        { name: "Ring", reference: "#pb-off span.decoration", replica: ".ui-toggle", ignore: [...inner, "transform", "color", "background-color", "box-shadow"] },
      ],
    },
    {
      slug: "switch",
      state: "on-focus-visible",
      themes,
      reference: tab(createPage, inventorySwitch),
      replica: tabReplica("/fixture/switch?defaultChecked=true", ".ui-switch"),
      parts: [
        { name: "Track", reference: `${inventorySwitch} input`, replica: ".ui-switch" },
        { name: "Thumb", reference: `${inventorySwitch} input::before`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "radio-group",
      state: "focus-visible",
      themes,
      reference: tab(runtime, "#radio"),
      replica: tabReplica("/fixture/radio-group", ".ui-radio-group-item[data-checked]"),
      parts: [{ name: "Checked", reference: "#radio input.radio:checked", replica: ".ui-radio-group-item[data-checked]" }],
    },
    {
      slug: "textarea",
      state: "focus-visible",
      themes,
      reference: tab(runtime, "#f-area"),
      replica: tabReplica("/fixture/textarea?placeholder=Describe&rows=3", ".ui-textarea"),
      parts: [{ name: "Textarea", reference: "#f-area div.input-wrapper", replica: ".ui-textarea", ignore: ["height", "padding-top", "padding-bottom"] }],
    },
    {
      slug: "input",
      state: "focus-visible",
      themes,
      reference: tab(createPage, 's-internal-text-field[name="title"]'),
      replica: tabReplica("/fixture/input?placeholder=Short%20sleeve%20t-shirt", ".ui-input"),
      parts: [{ name: "Input", reference: title, replica: ".ui-input" }],
    },
    {
      slug: "select",
      state: "focus-visible",
      themes,
      reference: tab(generalPage, unitSelect),
      replica: tabReplica("/fixture/select", ".ui-select-trigger"),
      parts: [
        { name: "Trigger", reference: `${unitSelect} div.select`, replica: ".ui-select-trigger" },
        { name: "Arrow", reference: `${unitSelect} span.select-arrow svg`, replica: ".ui-select-trigger::after", ignore: ["color", "background-color"] },
      ],
    },
    {
      slug: "checkbox",
      state: "off-focus-visible",
      themes,
      reference: tab(generalPage, `${offCheckbox} input`),
      replica: tabReplica("/fixture/checkbox", ".ui-checkbox"),
      parts: [{ name: "Checkbox", reference: `${offCheckbox} .Polaris-Checkbox__Backdrop`, replica: ".ui-checkbox" }],
    },
    {
      slug: "link",
      state: "focus-visible",
      themes,
      reference: tab(checkoutPage, 's-internal-link[href="https://www.shopify.com/shop"]'),
      replica: tabReplica("/fixture/link?children=Markets&href=%23", ".ui-link"),
      parts: [{ name: "Link", reference: shopLink, replica: ".ui-link", ignore: content }],
    },
    ...button("secondary", createPage, addDefinition, "variant=secondary&children=Add%20definition", true),
    ...button("tertiary", generalPage, 's-internal-button[variant="tertiary"]:has-text("View benefits")', "variant=tertiary&children=View%20benefits"),
    ...button("critical", runtime, "#b-critical", "variant=critical&children=Delete"),
    ...button("critical-secondary", runtime, "#b-critical-secondary", "variant=critical-secondary&children=Delete", true),
    {
      slug: "toggle",
      state: "off",
      themes,
      reference: runtime,
      replica: { url: "/fixture/toggle?children=Bold" },
      parts: [
        { name: "Toggle", reference: "#pb-off button.button", replica: ".ui-toggle", ignore: ["background-color"] },
        { name: "Fill", reference: "#pb-off span.fill", replica: ".ui-toggle", ignore: [...inner, "transform", "color"] },
      ],
    },
    {
      slug: "toggle",
      state: "on",
      themes,
      reference: runtime,
      replica: { url: "/fixture/toggle?defaultPressed=true&children=Bold" },
      parts: [
        { name: "Toggle", reference: "#pb-on button.button", replica: ".ui-toggle", ignore: ["background-color", "box-shadow"] },
        { name: "Fill", reference: "#pb-on span.fill", replica: ".ui-toggle", ignore: [...inner, "transform", "color", "box-shadow"] },
        { name: "Inset", reference: "#pb-on span.decoration", replica: ".ui-toggle::after", ignore: [...inner, "transform", "color", "background-color"] },
      ],
    },
    {
      slug: "input",
      state: "rest",
      themes,
      reference: createPage,
      replica: { url: "/fixture/input?placeholder=Short%20sleeve%20t-shirt" },
      parts: [{ name: "Input", reference: title, replica: ".ui-input" }],
    },
    {
      slug: "select",
      state: "rest",
      themes,
      reference: generalPage,
      replica: { url: "/fixture/select" },
      parts: [
        { name: "Trigger", reference: 's-internal-select[name="currency.unitSystem"] div.select', replica: ".ui-select-trigger" },
        { name: "Arrow", reference: 's-internal-select[name="currency.unitSystem"] span.select-arrow svg', replica: ".ui-select-trigger::after", ignore: ["color", "background-color"] },
      ],
    },
    {
      slug: "switch",
      state: "on",
      themes,
      reference: createPage,
      replica: { url: "/fixture/switch?defaultChecked=true" },
      parts: [
        { name: "Track", reference: `${inventorySwitch} input`, replica: ".ui-switch" },
        { name: "Thumb", reference: `${inventorySwitch} input::before`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "switch",
      state: "off",
      themes,
      reference: page(create, title, [{ evaluate: uncheck }]),
      replica: { url: "/fixture/switch" },
      parts: [
        { name: "Track", reference: `${inventorySwitch} input`, replica: ".ui-switch" },
        { name: "Thumb", reference: `${inventorySwitch} input::before`, replica: ".ui-switch-thumb" },
      ],
    },
    {
      slug: "checkbox",
      state: "off",
      themes,
      reference: generalPage,
      replica: { url: "/fixture/checkbox" },
      parts: [{ name: "Checkbox", reference: ".Polaris-Checkbox:has(input:not(:checked)) .Polaris-Checkbox__Backdrop", replica: ".ui-checkbox" }],
    },
    {
      slug: "checkbox",
      state: "on",
      themes,
      reference: generalPage,
      replica: { url: "/fixture/checkbox?defaultChecked=true" },
      parts: [{ name: "Checkbox", reference: ".Polaris-Checkbox:has(input:checked) .Polaris-Checkbox__Backdrop", replica: ".ui-checkbox" }],
    },
    {
      slug: "badge",
      state: "neutral",
      themes,
      reference: createPage,
      replica: { url: "/fixture/badge?variant=neutral&children=Yes" },
      parts: [{ name: "Badge", reference: "s-internal-badge div.badge", replica: ".ui-badge" }],
    },
    badge("info"),
    badge("success", checkoutPage, 's-internal-badge[tone="success"]:has-text("Active")'),
    badge("caution"),
    badge("warning"),
    badge("critical"),
    {
      slug: "tag",
      state: "rest",
      themes,
      reference: createPage,
      replica: { url: "/fixture/tag?children=Add%20tags" },
      parts: [{ name: "Tag", reference: 's-clickable-chip[aria-label="Tags"] div.clickable-chip', replica: ".ui-tag", ignore: ["padding-left"] }],
    },
    {
      slug: "avatar",
      state: "base",
      themes,
      reference: generalPage,
      replica: { url: "/fixture/avatar" },
      parts: [{ name: "Avatar", reference: 's-avatar[size="base"] span.avatar', replica: ".ui-avatar", compareWidth: true, ignore: ["background-color", "color"] }],
    },
    {
      slug: "spinner",
      state: "base",
      themes,
      // The ring never stops turning, so both sides are held at its first frame, even if something plays it again.
      reference: { url: harness, setup: [ready, { wait: 500 }, { evaluate: still }, { wait: 100 }] },
      replica: { url: "/fixture/spinner", setup: [{ waitFor: ".ui-spinner" }, { wait: 300 }, { evaluate: still }, { wait: 100 }] },
      parts: [
        { name: "Spinner", reference: "#spinner span.spinner", replica: ".ui-spinner", compareWidth: true },
        // Polaris's ring is an svg element and the replica's the same svg as a background. The drawing is compared as the spinner's icon.
        { name: "Ring", reference: "#spinner span.spinner > svg", replica: ".ui-spinner::before", ignore: ["background-image", "background-position", "background-size", "background-repeat"] },
      ],
    },
    {
      slug: "link",
      state: "rest",
      themes,
      reference: checkoutPage,
      replica: { url: "/fixture/link?children=Markets" },
      parts: [{ name: "Link", reference: shopLink, replica: ".ui-link", ignore: content }],
    },
    {
      slug: "link",
      state: "hover",
      themes,
      reference: { url: checkout, setup: [...checkoutPage.setup, { hover: shopLink }, { wait: 400 }] },
      replica: { url: "/fixture/link?children=Markets", setup: [{ hover: ".ui-link" }, { wait: 400 }] },
      parts: [{ name: "Link", reference: shopLink, replica: ".ui-link", ignore: content }],
    },
    banner("info", notificationsPage, 's-internal-banner[tone="info"]'),
    banner("success"),
    banner("warning"),
    banner("critical"),
    {
      slug: "card",
      state: "rest",
      themes,
      reference: createPage,
      replica: { url: "/fixture/card" },
      parts: [{ name: "Card", reference: 's-internal-section:has(s-internal-text-field[name="title"]) div.card', replica: ".ui-card", ignore: [...content, ...padding, "row-gap", "column-gap"] }],
    },
    {
      slug: "table",
      state: "rest",
      themes,
      reference: createPage,
      replica: { url: "/fixture/table" },
      parts: [
        { name: "Head", reference: ".Polaris-Table-TableHeadingCell:not(.Polaris-Table-TableHeadingCell__Reserved)", replica: ".ui-table-head", ignore: content },
        { name: "Cell", reference: ".Polaris-Table-TableCell", replica: ".ui-table-cell", ignore: [...content, ...padding, "min-height", "font-size", "line-height", "font-weight", "letter-spacing", "color"] },
        { name: "Content", reference: ".Polaris-Table-TableCell__TableCellContent", replica: ".ui-table-cell", ignore: [...content, "min-height", "corner-shape", "background-color", "border-bottom-width", "border-bottom-style", "border-bottom-color"] },
      ],
    },
    {
      slug: "tabs",
      state: "rest",
      themes,
      reference: productsPage,
      replica: { url: "/fixture/tabs" },
      parts: [
        { name: "Active", reference: "button#all.Polaris-Tabs__Tab--active", replica: ".ui-tabs-tab[data-selected]", ignore: [...content, "background-color", "color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "outline-color", "font-size", "font-weight", "line-height", "letter-spacing"] },
        { name: "Ring", reference: "button#all.Polaris-Tabs__Tab--active::after", replica: ".ui-tabs-tab[data-selected]::after", ignore: ["color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "outline-color", "font-size", "font-weight", "line-height", "letter-spacing"] },
        { name: "Label", reference: "button#all span.Polaris-Text--root", replica: ".ui-tabs-tab[data-selected]", ignore: [...content, ...inner, ...radius, "background-color", "color", "display", "align-items", "justify-content", "cursor", "position"] },
      ],
    },
    {
      slug: "radio-group",
      state: "rest",
      themes,
      reference: checkoutPage,
      replica: { url: "/fixture/radio-group" },
      parts: [
        { name: "Checked", reference: `${contactChoice} input.radio:checked`, replica: ".ui-radio-group-item[data-checked]" },
        { name: "Unchecked", reference: `${contactChoice} input.radio:not(:checked)`, replica: ".ui-radio-group-item:not([data-checked])" },
      ],
    },
    {
      slug: "textarea",
      state: "rest",
      themes,
      reference: runtime,
      replica: { url: "/fixture/textarea?placeholder=Describe&rows=3" },
      parts: [{ name: "Textarea", reference: "#f-area div.input-wrapper", replica: ".ui-textarea", ignore: ["height", "padding-top", "padding-bottom"] }],
    },
    {
      slug: "progress",
      state: "rest",
      themes,
      reference: runtime,
      replica: { url: "/fixture/progress" },
      parts: [
        { name: "Track", reference: "#progress div.progress", replica: ".ui-progress-track", ignore: ["width"] },
        { name: "Indicator", reference: "#progress div.indicator", replica: ".ui-progress-indicator", ignore: ["width"] },
      ],
    },
    {
      slug: "field",
      state: "rest",
      themes,
      reference: runtime,
      parts: [
        { name: "Label", reference: "#f-affix label.label", replica: ".ui-field-label" },
        { name: "Description", reference: "#f-affix div.field-details", replica: ".ui-field-description" },
      ],
    },
    {
      slug: "label",
      state: "rest",
      themes,
      reference: runtime,
      replica: { url: "/fixture/label?children=Weight" },
      parts: [{ name: "Label", reference: "#f-affix label.label", replica: ".ui-label" }],
    },
    {
      slug: "fieldset",
      state: "rest",
      themes,
      reference: runtime,
      parts: [{ name: "Legend", reference: "#f-multi div.choice-list-label", replica: ".ui-fieldset-legend" }],
    },
    {
      slug: "input-group",
      state: "rest",
      themes,
      reference: runtime,
      replica: { url: "/fixture/input-group?specimen=InputGroup" },
      parts: [
        { name: "Group", reference: "#f-affix div.input-wrapper", replica: ".ui-input-group" },
        { name: "Addon", reference: "#f-affix div.connected-right span", replica: ".ui-input-group-addon >> nth=1" },
      ],
    },
    {
      slug: "number-field",
      state: "rest",
      themes,
      reference: runtime,
      parts: [{ name: "Group", reference: "#f-number div.input-wrapper", replica: ".ui-number-field-group", ignore: [...padding, "column-gap", "row-gap"] }],
    },
    {
      slug: "alert-dialog",
      state: "open",
      themes,
      reference: { url: harness, setup: [ready, { wait: 500 }, { click: "#f-open button.button" }, { waitFor: "#f-modal dialog.modal" }, { wait: 600 }] },
      replica: { url: "/fixture/alert-dialog?specimen=AlertDialog", setup: [{ click: ".ui-button" }, { waitFor: ".ui-alert-dialog-popup" }, { wait: 800 }] },
      parts: [{ name: "Popup", reference: "#f-modal dialog.modal", replica: ".ui-alert-dialog-popup", compareWidth: true, ignore: ["height"] }],
    },
    {
      slug: "pagination",
      state: "rest",
      themes,
      reference: runtime,
      replica: { url: pages },
      parts: [{ name: "Previous", reference: previous, replica: ".ui-pagination-button[data-direction] >> nth=0" }],
    },
    {
      slug: "pagination",
      state: "hover",
      themes,
      reference: { url: harness, setup: [ready, { wait: 500 }, { hover: previous }, { wait: 600 }] },
      replica: { url: pages, setup: [{ hover: ".ui-pagination-button[data-direction] >> nth=0" }, { wait: 600 }] },
      parts: [{ name: "Previous", reference: previous, replica: ".ui-pagination-button[data-direction] >> nth=0" }],
    },
    {
      slug: "pagination",
      state: "focus-visible",
      themes,
      reference: tab(runtime, "#f-page"),
      replica: tabReplica(pages, ".ui-pagination-button[data-direction] >> nth=0"),
      parts: [{ name: "Previous", reference: previous, replica: ".ui-pagination-button[data-direction] >> nth=0" }],
    },
    {
      slug: "separator",
      state: "horizontal",
      themes,
      reference: generalPage,
      replica: { url: "/fixture/separator?orientation=horizontal" },
      parts: [{ name: "Separator", reference: "s-divider hr:visible", replica: ".ui-separator" }],
    },
    {
      slug: "text",
      state: "body",
      themes,
      reference: generalPage,
      replica: { url: "/fixture/text?children=Body%20text" },
      parts: [{ name: "Text", reference: "s-internal-paragraph:not([color]) p.paragraph", replica: ".ui-text", ignore: content }],
    },
    {
      slug: "text",
      state: "heading",
      themes,
      reference: createPage,
      replica: { url: "/fixture/text?variant=heading&children=Inventory" },
      parts: [{ name: "Text", reference: 's-internal-heading[level="2"]:not([fontsize]) h2.heading', replica: ".ui-text", ignore: content }],
    },
    {
      slug: "text",
      state: "heading-large",
      themes,
      reference: generalPage,
      replica: { url: "/fixture/text?variant=heading-large&children=Business%20details" },
      parts: [{ name: "Text", reference: 's-heading[fontsize="large"] h2.heading', replica: ".ui-text", ignore: content }],
    },
    {
      slug: "popover",
      state: "open",
      themes,
      reference: page(create, title, [{ click: 's-clickable-chip[aria-label="Collections"] button.content-button' }, { waitFor: "s-popover div.popover:visible" }]),
      replica: { url: "/fixture/popover", setup: [{ click: "text=Project status" }, { waitFor: ".ui-popover-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: "s-popover div.popover.has-popover-anchor:visible", replica: ".ui-popover-popup", ignore: [...content, ...padding, "min-height", "row-gap", "column-gap"] }],
    },
    {
      slug: "tooltip",
      state: "open",
      themes,
      reference: page(create, title, [{ hover: 's-internal-button[icon="chevron-left"] a.button' }, { waitFor: "#P0-0-breadcrumb-back-tooltip div.tooltip" }]),
      replica: { setup: [{ hover: '.ui-button:has-text("Search")' }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: "#P0-0-breadcrumb-back-tooltip div.tooltip", replica: ".ui-tooltip-popup", ignore: content }],
    },
    {
      slug: "menu",
      state: "open",
      themes,
      reference: page(products, addProduct, [{ click: storeMenu }, { waitFor: "s-popover ul[role=menu]:visible" }]),
      replica: { url: "/fixture/menu", setup: [{ click: "text=Account" }, { waitFor: ".ui-menu-popup" }, { wait: 600 }] },
      parts: [
        { name: "Popup", reference: "s-popover:has(ul[role=menu]:visible) div.popover", replica: ".ui-menu-popup", ignore: [...content, ...padding, "row-gap", "column-gap"] },
        { name: "Item", reference: "ul[role=menu] .Polaris-ActionList__Item:not(#logout):visible", replica: ".ui-menu-item:not([data-highlighted])", ignore: content },
      ],
    },
    {
      slug: "dialog",
      state: "open",
      themes,
      reference: page(products, addProduct, [{ click: importButton }, { waitFor: ".Polaris-Modal-Dialog__Modal" }]),
      replica: { url: "/fixture/dialog", setup: [{ click: ".ui-button" }, { waitFor: ".ui-dialog-popup" }, { wait: 800 }] },
      parts: [{ name: "Popup", reference: ".Polaris-Modal-Dialog__Modal", replica: ".ui-dialog-popup", ignore: ["height", ...padding] }],
    },
    {
      slug: "command-palette",
      state: "open",
      themes,
      reference: page(products, addProduct, [{ click: 'button[aria-label="Search"][aria-keyshortcuts]' }, { waitFor: '[class*="_AdminSearch_"]' }]),
      replica: { setup: [{ click: "text=Open command menu" }, { waitFor: ".ui-command-palette" }, { wait: 600 }] },
      parts: [{ name: "Popup", reference: '[class*="_AdminSearch_"]', replica: ".ui-command-palette", compareWidth: true, ignore: ["height", "display", "position", "flex-direction"] }],
    },
  ],
} satisfies StyleTargets;
