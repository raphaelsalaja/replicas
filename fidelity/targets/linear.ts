import { PSEUDO_PROPERTIES } from "../lib/probe.ts";
import type { Motion, Step, StyleTargets, Target } from "../lib/types.ts";

const firstDay = '[id="general.firstDayOfWeek-control"]';
const pointerCursors = '[id="interfaceAndTheme.pointerCursors-control"]';
const emoticons = '[id="general.convertTextEmoticons-control"]';
const inherited = ["color", "font-size", "font-weight", "line-height"];
const login = "https://linear.app/login";
const google = 'button:has-text("Continue with Google")';
const emailButton = 'button[type=button]:has-text("Continue with email")';
const emailInput = 'input[placeholder^="Enter your email"]';
type Page = { url: string; setup: Step[] };
const loginPage: Page = { url: login, setup: [{ waitFor: google }, { wait: 400 }] };
const emailPage: Page = { url: login, setup: [{ click: emailButton }, { waitFor: emailInput }, { wait: 400 }, { evaluate: "document.activeElement?.blur()" }, { mouse: [4, 4] }, { wait: 300 }] };
const primaryLarge = "/fixture/button?specimen=ButtonPrimaryLarge";
const secondaryLarge = "/fixture/button?specimen=ButtonSecondaryLarge";
const fixture = (url: string, steps: Step[] = []): Page => ({ url, setup: steps });
const largeInput = "/fixture/input?size=large&placeholder=Enter%20your%20email%20address%E2%80%A6";
const tabbed = (side: Page, selector: string): Page => ({ url: side.url, setup: [...side.setup, { tabTo: selector }, { wait: 300 }] });
const hovered = (side: Page, selector: string): Page => ({ url: side.url, setup: [...side.setup, { hover: selector }, { wait: 300 }] });


// References from inside the app are read from pages saved in .match/fidelity/pages/linear (see README, "Saved pages").
// Linear's own icons are swapped for a plain square of the same size first, so their size, place and colour are
// compared without keeping the drawings. The glyphs components ship themselves, such as chevrons, stay.
const plain = (icons: string, recolour = false): Step => ({
  evaluate: `for (const svg of document.querySelectorAll(${JSON.stringify(icons)})) {
    const { width, height } = svg.getBoundingClientRect();
    svg.style.width = width + "px";
    svg.style.height = height + "px";
    svg.setAttribute("viewBox", "0 0 16 16");
    if (${recolour}) svg.style.fill = "currentColor";
    svg.innerHTML = '<path d="M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z"/>';
  }`,
});
const tooltip = "[data-animated-popover-container][data-placement]:not([data-focus-trap-active]) div[style*=\"transform-origin\"]";
// Linear moves its popups from a script, so how they open and close was recorded in the live app. See "Recorded motion" in the README.
const moving = (recorded: string, open: Step[], close: Step[] = [{ press: "Escape" }], before: Step[] = [{ press: "Escape" }]): Motion => ({
  part: "Popup",
  reference: [],
  replica: [...before, { wait: 900 }, ...open],
  close,
  recorded,
});
const away: Step[] = [{ mouse: [600, 600] }];
const popup = "[data-animated-popover-container]";
const rowIcon = `${popup} [role=option] > div > div[aria-hidden] > svg`;
// The search field holds a second, unseen copy of its placeholder to size itself by.
const noSizer: Step = { evaluate: "document.head.insertAdjacentHTML('beforeend', '<style>[data-action-menu-input]::after { content: none !important }</style>')" };
// Words someone wrote are swapped for neutral ones before anything is measured, so no reference holds them.
const words = (selector: string, text: string): Step => ({
  evaluate: `{ const at = [...document.querySelectorAll(${JSON.stringify(selector)})].filter((el) => !el.querySelector("p")); for (const el of at) el.textContent = ${JSON.stringify(text)}; }`,
});
// A plain grey picture in place of anyone's photo.
const plainPhoto: Step = { evaluate: `for (const img of document.querySelectorAll('img[alt^="Avatar of"]')) { img.srcset = ""; img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect width='32' height='32' fill='%23999'/%3E%3C/svg%3E"; }` };
const neutralCard = `{
    const card = document.querySelector('[data-animated-popover-container]');
    const key = card.querySelector('button[aria-label^="Copy"]');
    key.firstChild.textContent = "ENG-123"; key.setAttribute("aria-label", "Copy");
    card.querySelector('a[href*="/profiles/"] span span').textContent = "member";
    card.querySelector('a[href*="/issue/"]').textContent = "Polish the keyboard shortcut hints so every menu shows them in the same place";
    card.querySelector('a[href*="/project/"] span').textContent = "Project";
  }`;
const filtersUpTo = (last: string) => `{
    const rows = [...document.querySelector("${popup} ul").children];
    for (const row of rows.slice(rows.findIndex((row) => row.textContent.trim() === ${JSON.stringify(last)}) + 1)) row.remove();
  }`;
const gaps = ["row-gap", "column-gap"];
// What a popup holds is up to whoever uses it, so only the surface itself is compared.
const surface = ["marks", "height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", ...inherited];
const rightClick: Step = {
  evaluate: "document.querySelector('.ui-context-menu-trigger').dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 40, clientY: 10, button: 2 }))",
};
// For a part that is only there to compare a few properties.
const allBut = (...kept: string[]) => [...PSEUDO_PROPERTIES, "marks"].filter((name) => !kept.includes(name));
// A native radio or checkbox reports the padding and colours the browser gives it, which nothing draws.
const nativeRadio = ["padding-top", "padding-right", "padding-bottom", "padding-left", "marks"];
// Both sides stop at the same moment, so how far an animation has run by then is compared too.
const frozen: Step = { evaluate: "for (const animation of document.getAnimations()) if (animation.timeline instanceof DocumentTimeline) { animation.pause(); animation.currentTime = 1000; }" };
// Linear's public website starts out dark. Its stylesheet holds a light theme too, which its docs switch to with this attribute.
const website = (path: string, steps: Step[] = []): Target["reference"] => ({
  url: `https://linear.app${path}`,
  public: true,
  setup: [{ evaluate: "document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'" }, ...steps, { wait: 900 }],
});
const product = 'header button:has-text("Product")';
const siteMenu = "[class*=_popup]:has([class*=_subItems])";
const outline = ["outline-width", "outline-style", "outline-color", "outline-offset"];
// The site's menu ends in a row of news, which the replica has no part for. Without it, the panel reaches the bottom.
const noFooter: Step = { evaluate: "document.querySelector('[class*=_popup]:has([class*=_subItems])').style.setProperty('--panel-bottom', '8px')" };
// No document here has a folding section, so two are written into the page with the classes Linear's editor gives them. Its stylesheet does the rest.
const sections: Step = { evaluate: `{
    const section = (open, title, words) => '<div class="block-node collapsible-section" data-heading-content-type="h3"' + (open ? ' data-open="true"' : "") + '><div><div class="collapsible-heading"><div class="collapse-toggle"><button type="button"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M6.75194 10.6239C6.41861 10.8183 6 10.5779 6 10.192V5.80802C6 5.42212 6.41861 5.18169 6.75194 5.37613L10.5096 7.56811C10.8404 7.76105 10.8404 8.23895 10.5096 8.43189L6.75194 10.6239Z"/></svg></button></div><h3 class="heading-node">' + title + '</h3></div><p class="text-node">' + words + "</p></div></div>";
    const editor = [...document.querySelectorAll(".editor")].sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0];
    editor.innerHTML = section(true, "What is included?", "Every plan includes unlimited projects.") + section(false, "Can I change plans later?", "Yes.");
    editor.classList.add("readonly");
    editor.id = "sections";
    editor.style.width = "400px";
  }` };
const squareSteps: Step = { evaluate: `for (const path of document.querySelectorAll(".ui-number-field-icon path")) { path.closest("svg").setAttribute("viewBox", "0 0 16 16"); path.style.d = "path('M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z')"; path.style.fill = "currentColor"; path.style.stroke = "none"; }` };
const specimen = (slug: string, name: string, steps: Step[] = []): Page => ({ url: `/fixture/${slug}?specimen=${name}`, setup: steps });
const siteMenuOpen = website("/homepage", [{ waitFor: product }, { wait: 1200 }, { click: product }, { wait: 400 }, { mouse: [4, 700] }, noFooter]);
const siteMenuSpecimen = specimen("navigation-menu", "NavigationMenu", [{ click: ".ui-navigation-menu-trigger" }, { wait: 400 }, { mouse: [4, 700] }, { wait: 400 }]);

// Each control is also compared under the pointer and with the keyboard's focus. The pages keep Linear's stylesheets, so both still work there.
const states: Record<string, (selector: string) => Step[]> = {
  hover: (selector) => [{ hover: selector }, { wait: 400 }],
  "focus-visible": (selector) => [{ press: "Shift" }, { focus: selector }, { wait: 400 }],
};
// A control inside the part, when the part itself isn't what the pointer or the keyboard reaches: [state, Linear's, the replica's].
type Inner = [string, string, string];
const interactive: Record<string, Inner[]> = {
  "radio-group on": [],
  "radio-group off": [],
  "number-field rest": [["input", "#number input", ".ui-number-field-input"], ["step", "#number button", ".ui-number-field-stepper"]],
  "navigation-menu link": [["", "[class*=_subItems] a", ".ui-navigation-menu-link"]],
  "navigation-menu closed": [],
  "otp-field filled": [["", emailInput, ".ui-otp-field input"]],
  "accordion closed": [["heading", "#sections .collapsible-section + .collapsible-section .collapsible-heading", ".ui-accordion > * + * .ui-accordion-trigger"]],
  "switch off": [],
  "switch on": [],
  "button borderless": [],
  "button muted": [],
  "button icon": [],
  "input rest": [],
  "tabs rest": [],
  "toggle on": [],
  "toggle off": [],
  "checkbox off": [],
  "checkbox on": [],
  "collapsible open": [["", 'button[aria-controls="sidebarWorkspace"]', ".ui-collapsible-trigger"]],
  "toolbar rest": [
    ["actions", 'button[aria-label="Open command menu"]', ".ui-toolbar-button"],
    ["clear", 'button[aria-label="Clear selected"]', ".ui-toolbar-button[aria-label]"],
  ],
  "select chip": [],
  "select rest": [],
};
// Linear focuses the unseen input inside its checkbox.
const unfocusable = new Set(["accordion", "checkbox"]);
const withStates = (target: Target): Target[] => {
  const inner = interactive[`${target.slug} ${target.state}`];
  if (!inner) return [target];
  const [part] = target.parts;
  const at: Inner[] = inner.length ? inner : [["", part.reference, part.replica]];
  const reach = (side: Target["reference"], steps: Step[]) => ({ ...side, setup: [...(side.setup ?? []), ...steps] });
  return [
    target,
    ...at.flatMap(([name, reference, replica]) =>
      Object.entries(states)
        .filter(([state]) => state === "hover" || !unfocusable.has(target.slug))
        .map(([state, steps]) => ({
          ...target,
          state: [target.state, name, state].filter(Boolean).join("-"),
          reference: reach(target.reference, steps(reference)),
          replica: reach(target.replica ?? {}, steps(replica)),
        })),
    ),
  ];
};

// Linear's small dialog, as it looks when the plan's limit is reached. What it lists about plans is left out.
const smallPopup = "[data-small-popup]";
const smallBackdrop = 'div:has(+ [role=dialog][data-focus-trap-active]):not([role])';
const smallDialog: Step[] = [
  {
    evaluate: `{
    const popup = document.querySelector('[role=dialog] div:has(> button[aria-label="Close modal dialog"])');
    popup.setAttribute("data-small-popup", "");
    const icon = popup.querySelector('svg[width="32"]');
    icon.style.width = icon.style.height = "32px";
    icon.setAttribute("viewBox", "0 0 16 16");
    icon.innerHTML = '<path d="M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z"/>';
    popup.querySelector("button").remove();
    popup.querySelector("ul").parentElement.remove();
    for (const span of popup.querySelectorAll("span")) if (span.textContent === "Error") span.remove();
    const [title, description] = [popup.querySelector("span > span"), popup.querySelector("span:has(> span) + span")];
    title.textContent = "Delete this project?";
    description.textContent = "Its files and comments go with it.";
    const [second, first] = [...popup.querySelectorAll("button")].reverse();
    first.textContent = "Cancel";
    second.textContent = "Delete";
  }`,
  },
];

// Linear's window for a new issue. The switch between issues and chats holds the name of a computer, and the team and the assignee are someone's, so they go.
const newIssue: Step[] = [
  {
    evaluate: `{
    const popup = document.querySelector("#fast_create_modal_content");
    for (const el of popup.querySelectorAll('[role=tablist], [data-menu-open]:has([aria-label="More destinations"]), [role=button][aria-label^="Your workspace"]')) el.parentElement.style.visibility = "hidden";
    for (const name of ["Set team", "Change assignee"]) {
      const chip = popup.querySelector('[aria-label^="' + name + '"]').closest("[data-menu-open]");
      (chip.parentElement.tagName === "SPAN" ? chip.parentElement : chip).remove();
    }
    const at = [...popup.querySelectorAll("p[data-empty-text]")];
    const colours = at.map((line) => getComputedStyle(line, "::before").color);
    at.forEach((line, i) => { line.textContent = line.dataset.emptyText; line.style.color = colours[i]; });
    document.head.insertAdjacentHTML("beforeend", "<style>[data-empty-text]::before { content: none !important }</style>");
  }`,
  },
  plain('#fast_create_modal_content button:not([aria-label="More create options"]) svg', true),
];

// The agent's chat. What was said in it is swapped for neutral words, and the parts a replica has no place for are taken out.
const inChat = (script: string): Step => ({ evaluate: `{ ${script} }` });
const steps = inChat(`
    const card = document.querySelector('[aria-label="Activity steps"]').parentElement.parentElement;
    card.id = "tool-steps";
    const region = card.querySelector('[aria-label="Trace steps"]');
    for (const row of [...region.children].slice(1)) row.remove();
    const [inline, full] = region.querySelectorAll("code");
    inline.closest("div").remove();
    region.querySelector("svg").parentElement.remove();
    full.textContent = "node --version";`);
// Linear's own cut of Inter sets the digits in "5.5" 0.4px closer, so the models go by their first names.
const named = `for (const name of document.querySelectorAll('button[aria-label^="Model:"] span, [role=dialog] span')) if (!name.children.length) name.textContent = name.textContent.replace(/ [\\d.]+$/, "");`;
const modelMenu = "[role=dialog][aria-label=Menu]";

const targets: Target[] = [
  {
    slug: "switch",
    state: "off",
    reference: { page: "settings-appearance" },
    replica: { url: "/fixture/switch" },
    parts: [
      { name: "Track", reference: pointerCursors, replica: ".ui-switch", ignore: inherited },
      { name: "Thumb", reference: `${pointerCursors}::after`, replica: ".ui-switch-thumb", ignore: inherited },
    ],
  },
  {
    slug: "switch",
    state: "on",
    reference: { page: "settings-general" },
    replica: { url: "/fixture/switch?defaultChecked=true" },
    parts: [
      { name: "Track", reference: emoticons, replica: ".ui-switch[data-checked]", ignore: inherited },
      { name: "Thumb", reference: `${emoticons}::after`, replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
    ],
  },
  {
    slug: "switch",
    state: "small-on",
    reference: { page: "display-options" },
    replica: { url: "/fixture/switch?size=small&defaultChecked=true" },
    parts: [
      { name: "Track", reference: "#showSubIssues", replica: ".ui-switch[data-checked]", ignore: inherited },
      { name: "Thumb", reference: "#showSubIssues::after", replica: ".ui-switch[data-checked] .ui-switch-thumb", ignore: inherited },
    ],
  },
  {
    slug: "button",
    state: "borderless",
    reference: { page: "settings-appearance" },
    replica: specimen("button", "ButtonBorderless"),
    parts: [{ name: "Button", reference: 'button:text-is("Customize")', replica: ".ui-button" }],
  },
  {
    slug: "button",
    state: "muted",
    reference: { page: "issues", setup: [plain('button[aria-label="New issue"] svg')] },
    replica: specimen("button", "ButtonMuted"),
    parts: [{ name: "Button", reference: 'button[aria-label="New issue"]', replica: ".ui-button", ignore: gaps }],
  },
  {
    slug: "button",
    state: "icon",
    reference: { page: "issues", setup: [plain('button[aria-label="Add filter"] svg')] },
    replica: specimen("button", "ButtonIcon"),
    parts: [{ name: "Button", reference: 'button[aria-label="Add filter"]', replica: ".ui-button", ignore: gaps }],
  },
  {
    slug: "input",
    state: "rest",
    reference: { page: "settings-profile", setup: [{ evaluate: "document.querySelector('#title').value = ''" }] },
    replica: { url: "/fixture/input?size=normal&placeholder=Software%20engineer" },
    parts: [{ name: "Input", reference: "input#title", replica: ".ui-input" }],
  },
  {
    slug: "fieldset",
    state: "rest",
    reference: { page: "settings-appearance" },
    replica: specimen("fieldset", "Fieldset"),
    parts: [{ name: "Legend", reference: "#interfaceAndTheme h3", replica: ".ui-fieldset-legend" }],
  },
  {
    slug: "separator",
    state: "rest",
    reference: { page: "settings-general" },
    replica: { url: "/fixture/separator" },
    parts: [{ name: "Line", reference: "#general section li::after", replica: ".ui-separator", ignore: ["width", ...inherited] }],
  },
  {
    slug: "tabs",
    state: "rest",
    reference: { page: "issues" },
    replica: specimen("tabs", "Tabs"),
    parts: [
      { name: "Active", reference: 'a[data-disabled][data-active=true]:has-text("Assigned")', replica: ".ui-tabs-tab[data-selected]", ignore: gaps },
      { name: "Tab", reference: 'a[data-disabled="false"]:has-text("Created")', replica: ".ui-tabs-tab:not([data-selected])", ignore: gaps },
    ],
  },
  {
    slug: "toggle-group",
    state: "rest",
    reference: { page: "display-options", setup: [plain('[role=tablist] svg')] },
    replica: specimen("toggle-group", "ToggleGroup"),
    parts: [{ name: "Group", reference: `${popup} [role=tablist]`, replica: ".ui-toggle-group-group", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", ...inherited] }],
  },
  {
    slug: "toggle",
    state: "on",
    reference: { page: "display-options" },
    replica: { url: "/fixture/toggle?size=small&defaultPressed=true&children=Status" },
    parts: [{ name: "Toggle", reference: `${popup} button:text-is("Status")`, replica: ".ui-toggle", ignore: gaps }],
  },
  {
    slug: "toggle",
    state: "off",
    reference: { page: "display-options" },
    replica: { url: "/fixture/toggle?size=small&children=Creator" },
    parts: [{ name: "Toggle", reference: `${popup} button:text-is("Creator")`, replica: ".ui-toggle", ignore: gaps }],
  },
  {
    slug: "checkbox",
    state: "off",
    reference: { page: "issues", setup: [{ evaluate: "for (const box of document.querySelectorAll('[aria-label=\"Select issue\"]')) for (const at of [box, box.parentElement, box.parentElement.parentElement]) at.style.opacity = 1" }] },
    replica: { url: "/fixture/checkbox" },
    parts: [{ name: "Box", reference: '[aria-label="Select issue"] > div', replica: ".ui-checkbox", ignore: inherited }],
  },
  {
    slug: "checkbox",
    state: "on",
    reference: { page: "selected" },
    replica: { url: "/fixture/checkbox?defaultChecked=true" },
    parts: [{ name: "Box", reference: 'div:has(> input[aria-checked=true])', replica: ".ui-checkbox[data-checked]", ignore: inherited }],
  },
  {
    slug: "checkbox-group",
    state: "rows",
    reference: { page: "checks" },
    replica: specimen("checkbox-group", "CheckboxGroup"),
    parts: [
      { name: "Group", reference: "#grid > div", replica: ".ui-checkbox-group-group", compareWidth: true, ignore: ["display", "margin-top", "column-gap", ...inherited] },
      { name: "Ticked", reference: "#grid div:has(> input[aria-checked=true])", replica: ".ui-checkbox[data-checked]", ignore: ["margin-right", ...inherited] },
      { name: "Empty", reference: "#grid div:has(> input):not(:has(> input[aria-checked=true]))", replica: ".ui-checkbox:not([data-checked])", ignore: ["margin-right", ...inherited] },
    ],
  },
  {
    slug: "badge",
    state: "rest",
    reference: { page: "settings-general" },
    replica: { url: "/fixture/badge?children=Beta" },
    parts: [{ name: "Badge", reference: 'button div:text-is("Beta")', replica: ".ui-badge" }],
  },
  {
    slug: "avatar",
    state: "small",
    reference: { page: "issues", setup: [plainPhoto] },
    replica: specimen("avatar", "Avatar"),
    parts: [{ name: "Avatar", reference: '[data-list-row] img[alt^="Avatar of"]', replica: ".ui-avatar-image", compareWidth: true, ignore: inherited }],
  },
  {
    slug: "collapsible",
    state: "open",
    reference: { page: "issues" },
    replica: specimen("collapsible", "Collapsible"),
    // Linear's button sits inside the row that draws the hover and the focus ring, and the replica's button is that row.
    parts: [{ name: "Row", reference: 'div:has(> button[aria-controls="sidebarWorkspace"])', replica: ".ui-collapsible-trigger", ignore: [...inherited, ...gaps, "padding-left", "padding-right"] }],
  },
  {
    slug: "toolbar",
    state: "rest",
    reference: { page: "selected", setup: [plain('div:has(> div > div > button[aria-label="Open command menu"]) svg')] },
    replica: specimen("toolbar", "Toolbar"),
    parts: [{ name: "Bar", reference: 'div:has(> div > div > button[aria-label="Open command menu"])', replica: ".ui-toolbar", ignore: inherited }],
  },
  {
    slug: "popover",
    state: "open",
    reference: { page: "display-options", setup: [plain('[role=tablist] svg'), plain('button[aria-label="Direction"] svg')] },
    replica: specimen("popover", "Popover", [{ click: "button" }, { wait: 600 }]),
    parts: [{ name: "Popup", reference: `${popup} > [data-focus-trap-active] > div > div > div:nth-child(2) > div:first-child`, replica: ".ui-popover-popup", compareWidth: true, ignore: surface.filter((property) => property !== "marks") }],
    motion: moving("popover", [{ click: "button" }]),
  },
  {
    slug: "preview-card",
    state: "open",
    reference: { page: "hovercard", setup: [plain(`${popup} svg`, true), plainPhoto, { evaluate: neutralCard }] },
    replica: specimen("preview-card", "PreviewCard", [{ hover: ".ui-preview-card-trigger" }, { wait: 1200 }]),
    motion: moving("hover-card", [{ hover: ".ui-preview-card-trigger" }], away, away),
    parts: [{ name: "Popup", reference: '[data-animated-popover-container] div:has(> div > div > div > div > span > div > button[aria-label^="Copy"])', replica: ".ui-preview-card-popup", compareWidth: true, ignore: surface.filter((property) => property !== "marks") }],
  },
  {
    slug: "autocomplete",
    state: "open",
    reference: { page: "filter", setup: [plain(rowIcon), noSizer, { evaluate: filtersUpTo("Advanced filter") }] },
    // The key that opens the list also highlights its first row, and Linear's has none highlighted here.
    replica: specimen("autocomplete", "Autocomplete", [{ click: ".ui-autocomplete-input" }, { press: "ArrowDown" }, { wait: 600 }, { evaluate: 'document.querySelector(".ui-autocomplete-item[data-highlighted]")?.removeAttribute("data-highlighted")' }, { wait: 300 }]),
    parts: [
      // Linear's list is as tall as every filter it could show, and its first row holds the padding.
      { name: "List", reference: `${popup} ul`, replica: ".ui-autocomplete-list", ignore: ["height", "padding-top", "padding-bottom", ...inherited] },
      { name: "Popup", reference: popup, replica: ".ui-autocomplete-popup", ignore: ["marks", "width", "height"] },
    ],
    motion: moving("filter", [{ click: ".ui-autocomplete-input" }, { press: "ArrowDown" }]),
  },
  {
    slug: "dialog",
    state: "open",
    reference: { page: "new-issue", setup: newIssue },
    replica: specimen("dialog", "Dialog", [{ click: "button" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }]),
    parts: [
      { name: "Popup", reference: "#fast_create_modal_content", replica: ".ui-dialog-popup", ignore: ["marks", ...inherited] },
      { name: "Ring", reference: "#fast_create_modal_content > div:last-child", replica: ".ui-dialog-popup::after", ignore: ["marks", "height", "width", ...inherited] },
    ],
    motion: moving("new-issue", [{ click: "button" }]),
  },
  {
    slug: "dialog",
    state: "contents",
    reference: { page: "new-issue", setup: [...newIssue, { evaluate: 'document.querySelector("#fast_create_modal_content > div:last-child").remove()' }] },
    replica: specimen("dialog", "Dialog", [{ click: "button" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }]),
    parts: [{ name: "Popup", reference: "#fast_create_modal_content", replica: ".ui-dialog-popup", ignore: ["transition", ...inherited] }],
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
    slug: "select",
    state: "chip",
    reference: { page: "display-options" },
    replica: specimen("select", "SelectChip"),
    parts: [{ name: "Trigger", reference: "#showCompletedIssues", replica: ".ui-select-trigger", compareWidth: true }],
  },
  {
    slug: "select",
    state: "rest",
    reference: { page: "settings-general" },
    replica: specimen("select", "Select"),
    parts: [{ name: "Trigger", reference: firstDay, replica: ".ui-select-trigger" }],
  },
  {
    slug: "select",
    state: "open",
    reference: { page: "select" },
    replica: specimen("select", "Select", [{ click: ".ui-select-trigger" }, { wait: 600 }]),
    parts: [{ name: "Popup", reference: "[role=presentation][data-select-variant][data-open]", replica: ".ui-select-popup" }],
    motion: moving("select", [{ click: ".ui-select-trigger" }]),
  },
  {
    slug: "menu",
    state: "open",
    reference: { page: "help", setup: [plain(rowIcon)] },
    replica: specimen("menu", "Menu", [{ click: "button" }, { wait: 600 }]),
    parts: [{ name: "Popup", reference: popup, replica: ".ui-menu-popup", ignore: ["padding-top", "padding-bottom"] }],
    motion: moving("menu", [{ click: "button" }]),
  },
  {
    slug: "context-menu",
    state: "open",
    reference: { page: "context", setup: [plain(rowIcon)] },
    replica: specimen("context-menu", "ContextMenu", [rightClick, { wait: 600 }]),
    parts: [{ name: "Popup", reference: popup, replica: ".ui-context-menu-popup", ignore: ["padding-top", "padding-bottom"] }],
    motion: moving("context-menu", [rightClick]),
  },
  {
    slug: "combobox",
    state: "open",
    reference: { page: "status", setup: [plain(rowIcon, true), noSizer] },
    replica: specimen("combobox", "Combobox", [{ click: ".ui-combobox-trigger" }, { wait: 600 }, { press: "ArrowDown" }, { wait: 200 }]),
    parts: [{ name: "Popup", reference: popup, replica: ".ui-combobox-popup" }],
    motion: moving("filter", [{ click: ".ui-combobox-trigger" }]),
  },
  {
    slug: "tooltip",
    state: "open",
    reference: { page: "members" },
    replica: specimen("tooltip", "Tooltip", [{ hover: "button" }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }]),
    parts: [{ name: "Popup", reference: tooltip, replica: ".ui-tooltip-popup", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] }],
    motion: moving("tooltip", [{ hover: "button" }], away, away),
  },
  {
    slug: "tooltip",
    state: "shortcut",
    reference: { page: "selected" },
    replica: specimen("tooltip", "TooltipShortcut", [{ hover: "button" }, { waitFor: ".ui-tooltip-popup" }, { wait: 600 }]),
    parts: [{ name: "Popup", reference: tooltip, replica: ".ui-tooltip-popup", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left"] }],
    motion: moving("tooltip", [{ hover: "button" }], away, away),
  },
  {
    slug: "toast",
    state: "open",
    reference: { page: "toast", setup: [plain("[data-sonner-toast] [role=status] > div:first-child svg"), words("[data-sonner-toast] [role=status] span > span:first-child", "Copied to clipboard")] },
    replica: specimen("toast", "Toast", [{ click: "button" }, { waitFor: ".ui-toast" }, { mouse: [4, 4] }, { wait: 800 }]),
    parts: [
      { name: "Toast", reference: "[data-sonner-toast] div:has(> [role=status])", replica: ".ui-toast", ignore: [...inherited, "transition", "outline"] },
      { name: "Shadow", reference: "[data-sonner-toast] div:has(> [role=status])::after", replica: ".ui-toast::after", ignore: inherited },
      { name: "Slide", reference: "[data-sonner-toast]", replica: ".ui-toast", ignore: allBut("transition") },
    ],
  },
  {
    slug: "alert-dialog",
    state: "open",
    reference: { page: "limit", setup: smallDialog },
    replica: specimen("alert-dialog", "AlertDialog", [{ click: "button" }, { waitFor: ".ui-alert-dialog-popup" }, { wait: 600 }]),
    parts: [
      { name: "Popup", reference: smallPopup, replica: ".ui-alert-dialog-popup", ignore: ["transition", ...inherited] },
      { name: "Title", reference: `${smallPopup} span > span`, replica: ".ui-alert-dialog-title", ignore: ["width", "height"] },
      { name: "Description", reference: `${smallPopup} span:has(> span) + span`, replica: ".ui-alert-dialog-description", ignore: ["width"] },
      { name: "Backdrop", reference: smallBackdrop, replica: ".ui-alert-dialog-backdrop", ignore: ["transition", ...inherited] },
    ],
    motion: moving("small-dialog", [{ click: "button" }]),
  },
  {
    slug: "dialog",
    state: "small",
    reference: { page: "limit", setup: smallDialog },
    replica: specimen("dialog", "DialogSmall", [{ click: "button" }, { waitFor: ".ui-dialog-popup" }, { wait: 600 }]),
    parts: [
      { name: "Popup", reference: smallPopup, replica: ".ui-dialog-popup", ignore: ["transition", ...inherited] },
      { name: "Title", reference: `${smallPopup} span > span`, replica: ".ui-dialog-title", ignore: ["width", "height"] },
      { name: "Description", reference: `${smallPopup} span:has(> span) + span`, replica: ".ui-dialog-description", ignore: ["width"] },
    ],
    motion: moving("small-dialog", [{ click: "button" }]),
  },
  {
    slug: "field",
    state: "rest",
    reference: { page: "settings-general" },
    replica: specimen("field", "Field"),
    parts: [
      { name: "Label", reference: '[id="general.firstDayOfWeek-control-label"]', replica: ".ui-field-label", ignore: gaps },
      { name: "Description", reference: '[id="general.firstDayOfWeek-control-label"] + span', replica: ".ui-field-description", ignore: ["width"] },
    ],
  },
  {
    slug: "field",
    state: "error",
    reference: { page: "limit" },
    replica: specimen("field", "FieldError"),
    parts: [{ name: "Error", reference: 'span[aria-label^="Organize your workspace"]', replica: ".ui-field-error", ignore: ["width"] }],
  },



  {
    slug: "slider",
    state: "rest",
    reference: {
      page: "model",
      setup: [
        inChat(`
    const input = document.querySelector("${modelMenu} input[type=range]");
    for (const dot of input.parentElement.querySelectorAll("span:not(input ~ span)")) dot.remove();
    const row = input.parentElement.parentElement.parentElement;
    row.id = "effort";
    row.style.padding = "0";
    row.style.width = "210px";
    document.head.insertAdjacentHTML("beforeend", "<style>#effort::before { content: none !important }</style>");
    ${named}`),
      ],
    },
    replica: specimen("slider", "Slider"),
    parts: [{ name: "Slider", reference: "#effort", replica: ".ui-slider", compareWidth: true, ignore: [...gaps, ...inherited] }],
  },
  // Linear has the next ones, but this account never shows them. The saved page "parts" holds Linear's own components, drawn inside the app with sample content.
  {
    slug: "radio-group",
    state: "on",
    reference: { page: "parts" },
    replica: specimen("radio-group", "RadioGroup"),
    parts: [{ name: "Radio", reference: "#radio-on input", replica: ".ui-radio-group-item", compareWidth: true, ignore: [...nativeRadio, ...inherited] }],
  },
  {
    slug: "radio-group",
    state: "off",
    reference: { page: "parts" },
    replica: specimen("radio-group", "RadioGroup"),
    parts: [{ name: "Radio", reference: "#radio-off input", replica: ".ui-radio-group-item[data-unchecked]", compareWidth: true, ignore: [...nativeRadio, ...inherited] }],
  },
  {
    slug: "progress",
    state: "rest",
    reference: { page: "parts" },
    replica: specimen("progress", "Progress"),
    parts: [
      { name: "Track", reference: "#bar-primary > div", replica: ".ui-progress-track", compareWidth: true, ignore: inherited },
      { name: "Indicator", reference: "#bar-primary > div > div", replica: ".ui-progress-indicator", compareWidth: true, ignore: inherited },
    ],
  },
  {
    slug: "progress",
    state: "indeterminate",
    reference: { page: "parts", setup: [frozen] },
    replica: specimen("progress", "ProgressIndeterminate", [frozen]),
    parts: [{ name: "Indicator", reference: "#bar-ind > div > div", replica: ".ui-progress-indicator", compareWidth: true, ignore: ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", ...inherited] }],
  },
  {
    slug: "meter",
    state: "rest",
    reference: { page: "parts" },
    replica: specimen("meter", "Meter"),
    parts: [
      { name: "Meter", reference: "#meter > div", replica: ".ui-meter", compareWidth: true, ignore: [...gaps, ...inherited] },
      { name: "Track", reference: "#meter [role=meter] > div", replica: ".ui-meter-track", compareWidth: true, ignore: inherited },
      { name: "Indicator", reference: "#meter [role=meter] > div > div", replica: ".ui-meter-indicator", compareWidth: true, ignore: inherited },
    ],
  },
  {
    slug: "number-field",
    state: "rest",
    reference: { page: "parts", setup: [plain("#number svg")] },
    replica: specimen("number-field", "NumberField", [squareSteps]),
    parts: [
      { name: "Field", reference: "#number", replica: ".ui-number-field", compareWidth: true, ignore: inherited },
      { name: "Input", reference: "#number input", replica: ".ui-number-field-input", compareWidth: true },
      { name: "Increment", reference: "#number button", replica: ".ui-number-field-stepper", compareWidth: true, ignore: [...gaps, "font-size", "font-weight", "line-height"] },
    ],
  },
  {
    slug: "accordion",
    state: "open",
    reference: { page: "image", setup: [sections] },
    replica: specimen("accordion", "Accordion"),
    parts: [
      { name: "Section", reference: "#sections .collapsible-section", replica: ".ui-accordion > *", compareWidth: true, ignore: ["padding-left", "transition", ...inherited] },
      { name: "Heading", reference: "#sections .collapsible-heading", replica: ".ui-accordion-trigger", compareWidth: true, ignore: ["padding-left", "margin-left", "transition", "marks", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "accordion",
    state: "closed",
    reference: { page: "image", setup: [sections] },
    replica: specimen("accordion", "Accordion"),
    parts: [{ name: "Heading", reference: "#sections .collapsible-section + .collapsible-section .collapsible-heading", replica: ".ui-accordion > * + * .ui-accordion-trigger", compareWidth: true, ignore: ["padding-left", "margin-left", "transition", ...gaps, ...inherited] }],
  },
  ...[
  ].map(({ slug, name, chart }) => ({
    slug,
    state: "axis",
    reference: { page: "parts" },
    replica: specimen(slug, name),
    // The labels are drawn text here, so their colour is a fill, which the pictures compare.
    parts: [
      { name: "Day", reference: `${chart} span`, replica: ".recharts-xAxis-tick-labels text", ignore: allBut("font-size", "font-weight", "font-family", "letter-spacing") },
      { name: "Amount", reference: `${chart} canvas ~ div:has(+ div)`, replica: ".recharts-yAxis-tick-labels text", ignore: allBut("font-size", "font-weight", "font-family", "letter-spacing") },
    ],
  })),
  {
    slug: "form",
    state: "rest",
    reference: emailPage,
    replica: specimen("form", "Form"),
    parts: [
      { name: "Form", reference: "form > div", replica: ".ui-form", compareWidth: true, ignore: inherited },
      { name: "Input", reference: emailInput, replica: ".ui-input", compareWidth: true },
      { name: "Button", reference: 'form button:has-text("Continue with email")', replica: ".ui-button", compareWidth: true },
    ],
  },
  {
    slug: "otp-field",
    state: "filled",
    reference: emailPage,
    replica: specimen("otp-field", "OtpField"),
    // Linear types its code straight into one input, so what's inside the box has no match.
    parts: [{ name: "Field", reference: emailInput, replica: ".ui-otp-field", ignore: ["width", "marks", "display", ...gaps, "line-height"] }],
  },
  {
    slug: "drawer",
    state: "open",
    reference: { page: "drawer" },
    replica: specimen("drawer", "Drawer", [{ click: "button" }, { wait: 700 }]),
    parts: [
      { name: "Popup", reference: "#drawer-surface", replica: ".ui-drawer-popup", compareWidth: true, ignore: ["marks", "display", "background-color", ...inherited] },
      { name: "Fill", reference: "#drawer-panel", replica: ".ui-drawer-popup", ignore: [...allBut("background-color"), "transition"] },
      { name: "Backdrop", reference: "#drawer-backdrop", replica: ".ui-drawer-backdrop", compareWidth: true, ignore: ["marks", ...inherited] },
    ],
  },
  {
    slug: "navigation-menu",
    state: "closed",
    reference: website("/homepage", [{ waitFor: product }, { wait: 1200 }]),
    replica: specimen("navigation-menu", "NavigationMenu"),
    parts: [{ name: "Trigger", reference: product, replica: ".ui-navigation-menu-trigger", compareWidth: true }],
  },
  {
    slug: "navigation-menu",
    state: "open",
    reference: siteMenuOpen,
    replica: siteMenuSpecimen,
    parts: [
      { name: "Popup", reference: siteMenu, replica: ".ui-navigation-menu-popup", ignore: ["marks", "width", "height", "display", "transition", ...inherited] },
      { name: "Panel", reference: `${siteMenu}::before`, replica: ".ui-navigation-menu-popup::before", ignore: ["marks", "height", "display", ...inherited] },
      { name: "Links", reference: "[class*=_subItems] [class*=_groupLinks]", replica: ".ui-navigation-menu-content", ignore: [...allBut("row-gap"), "transition"] },
      { name: "Open trigger", reference: product, replica: ".ui-navigation-menu-trigger", compareWidth: true },
      { name: "Trigger", reference: 'header button:has-text("Resources")', replica: "li + li .ui-navigation-menu-trigger", compareWidth: true },
      { name: "List", reference: "header nav ul ul", replica: ".ui-navigation-menu-list", ignore: ["marks", ...inherited] },
    ],
  },
  {
    slug: "navigation-menu",
    state: "link",
    reference: siteMenuOpen,
    replica: siteMenuSpecimen,
    parts: [
      { name: "Link", reference: "[class*=_subItems] a [class*=_inlineLink]", replica: ".ui-navigation-menu-link", compareWidth: true, ignore: [...inherited.slice(1), ...outline] },
      { name: "Link ring", reference: "[class*=_subItems] a", replica: ".ui-navigation-menu-link", ignore: [...allBut(...outline), "transition"] },
      { name: "Title", reference: "[class*=_linkTitle]", replica: ".ui-navigation-menu-title" },
      { name: "Description", reference: "[class*=_linkDescription]", replica: ".ui-navigation-menu-description" },
    ],
  },
];


export default {
  style: "linear",
  source: "Linear web app, logged in",
  platform: "web",
  auth: true,
  login: "https://linear.app/login",
  theme: { mode: "media" },
  trueScale: true,
  // Linear sets its code in Berkeley Mono, which is sold and can't be shipped.
  proprietaryFonts: ["Berkeley Mono Variable"],
  targets: targets.flatMap(withStates),
} satisfies StyleTargets;
