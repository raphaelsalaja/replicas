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
const signUp = 'a[href="/signup"]';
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
// The command menu lists every command. A specimen only needs enough of them to fill it.
const commandsUpTo = (last: string) => `{
    const rows = [...document.querySelector("[role=listbox]").children];
    for (const row of rows.slice(rows.findIndex((row) => row.textContent.includes(${JSON.stringify(last)})) + 1)) row.remove();
  }`;
// The search field holds a second, unseen copy of its placeholder to size itself by.
const noSizer: Step = { evaluate: "document.head.insertAdjacentHTML('beforeend', '<style>[data-action-menu-input]::after { content: none !important }</style>')" };
// Words someone wrote are swapped for neutral ones before anything is measured, so no reference holds them.
const words = (selector: string, text: string): Step => ({
  evaluate: `{ const at = [...document.querySelectorAll(${JSON.stringify(selector)})].filter((el) => !el.querySelector("p")); for (const el of at) el.textContent = ${JSON.stringify(text)}; }`,
});
// A plain grey picture in place of anyone's photo.
const plainPhoto: Step = { evaluate: `for (const img of document.querySelectorAll('img[alt^="Avatar of"]')) { img.srcset = ""; img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect width='32' height='32' fill='%23999'/%3E%3C/svg%3E"; }` };
// The comment box draws its placeholder in a ::before with no height, so it's put in as plain text of the same style to be measured.
const realPlaceholder: Step = { evaluate: `{ const line = document.querySelector('[data-empty-text="Leave a comment…"]'); const { color } = getComputedStyle(line, "::before"); line.textContent = line.dataset.emptyText; line.style.color = color; document.head.insertAdjacentHTML("beforeend", "<style>[data-empty-text]::before { content: none !important }</style>"); }` };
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
// Linear spaces an icon from its text with a margin and the replicas with a gap. The marks check that the space is the same.
// A table row can't be rounded itself, so its first and last cells are.
const radii = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"];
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
// The round button that closes a question has no part of its own in the replica.
const noDismiss: Step = { evaluate: "document.querySelector('#ask [aria-label=\"Dismiss options\"]').parentElement.style.display = 'none'" };
// Linear also shows the time played, the speed and a menu, which have no match in the replica.
const soundOnly: Step = { evaluate: `{ const row = document.querySelector("#audio > div > div > div"); const [, rewind, played, , , speed, menu] = row.children; for (const extra of [rewind, played, speed, menu]) extra.remove(); }` };
// The audio player hands its speed button these two colours.
const playerColours: Step = { evaluate: "document.querySelector('#speed').classList.add('sx-199lla5', 'sx-vcmdi5')" };
// The crosses are drawn in the muted label colour, which the placeholder shares.
const labelMutedIcons: Step = { evaluate: "for (const svg of document.querySelectorAll('#people svg')) svg.style.color = getComputedStyle(document.querySelector('#people-empty input'), '::placeholder').color" };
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
const breakdown = "div:has(> div > div + span + span)";
const noBreakdown: Step = { evaluate: `document.querySelector("${breakdown}").closest(".sx-1lmytr0").style.visibility = "hidden"` };
// The replica's markup names a source before its site and shows them the other way round.
const siteFirst: Step = { evaluate: "for (const title of document.querySelectorAll('.ui-sources-source-title')) title.before(title.nextSibling)" };
// Linear's pill also counts its sources, which the replica leaves to the words it's given.
const noCount: Step = { evaluate: "document.querySelector('#sources button > span:last-child').remove()" };
// No document here has a folding section, so two are written into the page with the classes Linear's editor gives them. Its stylesheet does the rest.
const sections: Step = { evaluate: `{
    const section = (open, title, words) => '<div class="block-node collapsible-section" data-heading-content-type="h3"' + (open ? ' data-open="true"' : "") + '><div><div class="collapsible-heading"><div class="collapse-toggle"><button type="button"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M6.75194 10.6239C6.41861 10.8183 6 10.5779 6 10.192V5.80802C6 5.42212 6.41861 5.18169 6.75194 5.37613L10.5096 7.56811C10.8404 7.76105 10.8404 8.23895 10.5096 8.43189L6.75194 10.6239Z"/></svg></button></div><h3 class="heading-node">' + title + '</h3></div><p class="text-node">' + words + "</p></div></div>";
    const editor = [...document.querySelectorAll(".editor")].sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0];
    editor.innerHTML = section(true, "What is included?", "Every plan includes unlimited projects.") + section(false, "Can I change plans later?", "Yes.");
    editor.classList.add("readonly");
    editor.id = "sections";
    editor.style.width = "400px";
  }` };
// Linear draws the terminal's letters on a canvas, over the same text left see-through. The text is what gets measured, without the empty end of each row.
const terminalText: Step = { evaluate: `{
    const rows = [...document.querySelectorAll("#terminal [data-row]")];
    const [first, , ...rest] = rows.map((row) => row.textContent.trimEnd());
    rows[0].textContent = first;
    rows[2].textContent = rest.join("\\n").trimEnd();
    rows[2].style.height = "";
    for (const row of rows.slice(3)) row.remove();
    document.querySelector("#terminal canvas").remove();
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
  "suggestion rest": [["", "#suggestion", ".ui-suggestion"]],
  "link-preview short": [["", "#link-card a", ".ui-link-preview"]],
  "radio-group on": [],
  "radio-group off": [],
  "number-field rest": [["input", "#number input", ".ui-number-field-input"], ["step", "#number button", ".ui-number-field-stepper"]],
  "voice-message rest": [["play", "#audio button", ".ui-voice-message-play"]],
  "voice-message speed": [],
  "sources closed": [],
  "sources open": [["source", "[role=dialog] li a", ".ui-sources-source"]],
  "tag-input empty": [["", "#people-empty input", ".ui-tag-input-input"]],
  "navigation-menu link": [["", "[class*=_subItems] a", ".ui-navigation-menu-link"]],
  "navigation-menu closed": [],
  "pagination next": [],
  "otp-field filled": [["", emailInput, ".ui-otp-field input"]],
  "test-results log": [["suite", "#steps-log button", ".ui-test-results-suite-trigger"]],
  "stack-trace open": [["trigger", "[data-step=failure]", ".ui-stack-trace-trigger"]],
  "accordion closed": [["heading", "#sections .collapsible-section + .collapsible-section .collapsible-heading", ".ui-accordion > * + * .ui-accordion-trigger"]],
  "task open": [["trigger", "#task2 [role=button]", ".ui-task-trigger"]],
  "subagent open": [["trigger", "#run [role=button]", ".ui-subagent-trigger"]],
  "switch off": [],
  "switch on": [],
  "button borderless": [],
  "button muted": [],
  "button icon": [],
  "button-group rest": [["down", 'button[aria-label="Navigate down"]', ".ui-button"]],
  "input rest": [],
  "input-group search": [["field", "input[data-search-input]", ".ui-input-group-input"]],
  "prompt-input empty": [
    ["attach", '[data-comment-input-editor-container] button[aria-label^="Attach"]', ".ui-prompt-input-button"],
    ["submit", 'button[aria-label="Submit comment"]', ".ui-prompt-input-submit"],
  ],
  "tabs rest": [],
  "toggle on": [],
  "toggle off": [],
  "checkbox off": [],
  "checkbox on": [],
  "tag small": [],
  "breadcrumbs rest": [],
  "collapsible open": [["", 'button[aria-controls="sidebarWorkspace"]', ".ui-collapsible-trigger"]],
  "toolbar rest": [
    ["actions", 'button[aria-label="Open command menu"]', ".ui-toolbar-button"],
    ["clear", 'button[aria-label="Clear selected"]', ".ui-toolbar-button[aria-label]"],
  ],
  "select chip": [],
  "select rest": [],
  "settings-layout item": [],
  "bar-list rest": [],
  "data-table sorted": [],
  "message action": [],
  "reasoning open": [],
  "tool open": [],
  "chat latest": [],
  "model-selector rest": [],
  "files-changed changed": [],
  "file-tree changed": [],
  "queue open": [["row", "#group-row", ".ui-queue-item"]],
  "plan open": [],
};
// Linear focuses the unseen input inside its checkbox, its tags and files can't be focused, and a list of counts or of things to do has nothing to press in the replica.
const unfocusable = new Set(["accordion", "checkbox", "tag", "bar-list", "files-changed", "file-tree", "queue"]);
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
          // At rest a row has the fill of the card it lies on. Its hover fill is its own.
          parts: target.slug === "bar-list" ? target.parts.map((each) => ({ ...each, ignore: each.ignore?.filter((property) => property !== "background-color") })) : target.parts,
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
// The arrow on a sorted column is a product icon too.
const squareSort = `for (const path of document.querySelectorAll(".ui-data-table-sort-icon path")) { path.style.d = "path('M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z')"; path.style.fill = "currentColor"; path.style.stroke = "none"; }`;

// Linear shows its caret for a moment while a page loads. This is the same element with the classes it had there.
const caret: Step[] = [{ evaluate: `document.body.insertAdjacentHTML("beforeend", '<main style="position:fixed;inset:0;z-index:9999;background:transparent"><div data-loading-caret="true" class="sx-1xc55vz sx-lup9mm sx-1cum3z5 sx-1rr2o7k sx-g01cxk sx-2zf0mg sx-1q3qbx4 sx-a4qsjk sx-1wzh9q8 sx-vo38ju sx-10l6tqk sx-uivejd sx-12lbrt0" style="--x-animationDelay: 1000ms"></div></main>')` }, { wait: 200 }];
const replay = (selector: string) => `{ const el = document.querySelector(${JSON.stringify(selector)}); el.replaceWith(el.cloneNode(true)); }`;
const show = (selector: string) => `Object.assign(document.querySelector(${JSON.stringify(selector)}).style, { animation: "none", opacity: "1" })`;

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

// A code block in an issue, with other code of the same kinds in it. The classes are the ones Linear colours code by.
const codeBlock = "pre.code-block";
const neutralCode: Step[] = [
  {
    evaluate: `{
    const block = document.querySelector("${codeBlock}");
    const token = (kind, text) => '<span class="syntax-' + kind + '">' + text + "</span>";
    block.querySelector("code").innerHTML = [
      token("comment", "// How often to try"),
      token("storage-type", "const") + " " + token("variable-other-constant", "retries") + " = " + token("constant-numeric", "5") + ";",
      token("keyword syntax-keyword-control", "return") + " " + token("entity-name-function", "load") + "(" + token("string", '"settings"') + ", " + token("variable", "retries") + ");",
    ].join("\\n");
    for (const line of [...block.querySelectorAll(":scope > [aria-hidden] > div")].slice(3)) line.remove();
    const [language, , copy] = block.querySelectorAll("[role=toolbar] button");
    language.querySelector("svg").remove();
    for (const tool of [...block.querySelector("[role=toolbar]").children]) if (tool !== language && tool !== copy) tool.remove();
  }`,
  },
  plain(`${codeBlock} svg`),
];

// The agent's chat. What was said in it is swapped for neutral words, and the parts a replica has no place for are taken out.
const inChat = (script: string): Step => ({ evaluate: `{ ${script} }` });
const said = inChat(`
    document.querySelector('[aria-label="Activity steps"]').parentElement.parentElement.remove();
    const of = (label) => [...document.querySelectorAll('[role=group][aria-label="' + label + '"]')];
    const user = of("User message").at(-1);
    user.id = "user-message";
    user.querySelector("p").textContent = "Show me one";
    const agent = of("Agent message").findLast((message) => message.querySelector('[aria-label="Message controls"]'));
    const body = [...agent.querySelectorAll('[aria-label="AI message"]')].at(-1);
    body.id = "agent-message";
    body.style.padding = "0";
    const [first, ...rest] = [...body.querySelectorAll("p")].filter((p) => !p.querySelector("strong"));
    for (const child of [...first.parentElement.children]) if (child !== first && child !== rest.at(-1)) child.remove();
    first.textContent = "Both steps worked. The page is ready to open.";
    rest.at(-1).textContent = "Should I keep the server running?";
    agent.querySelector('[aria-label="Message controls"]').id = "agent-controls";
    body.scrollIntoView({ block: "center" });`);
const worked = '[role=button]:has-text("Worked for 37 seconds")';
const workedOpen = inChat(`
    const trigger = [...document.querySelectorAll("[role=button]")].find((button) => button.textContent === "Worked for 37 seconds" && button.getAttribute("aria-expanded") === "true");
    const body = trigger.closest('[aria-label="Agent message"]').querySelector('[aria-label="AI message"]');
    body.id = "worked-body";
    body.style.padding = "16px 0 0";
    body.querySelector("p").textContent = "First I checked what the page accepts.";`);
const steps = inChat(`
    const card = document.querySelector('[aria-label="Activity steps"]').parentElement.parentElement;
    card.id = "tool-steps";
    const region = card.querySelector('[aria-label="Trace steps"]');
    for (const row of [...region.children].slice(1)) row.remove();
    const [inline, full] = region.querySelectorAll("code");
    inline.closest("div").remove();
    region.querySelector("svg").parentElement.remove();
    full.textContent = "node --version";`);
const latest = 'button[aria-label^="Latest"]';
const modelTrigger = 'button[aria-label^="Model:"]';
// Linear's own cut of Inter sets the digits in "5.5" 0.4px closer, so the models go by their first names.
const named = `for (const name of document.querySelectorAll('button[aria-label^="Model:"] span, [role=dialog] span')) if (!name.children.length) name.textContent = name.textContent.replace(/ [\\d.]+$/, "");`;
const modelMenu = "[role=dialog][aria-label=Menu]";

// A pull request linked to an issue. Half of the chip opens it and half adds another, where the replica removes it.
const attached = (state: string, [there, here]: Step[][]): Target => ({
  slug: "attachment",
  state,
  reference: {
    page: "linked",
    setup: [
      inChat(`
    const open = document.querySelector("button[aria-label^='Open feat']");
    const chip = open.closest("[data-contextual-menu]").parentElement;
    const remove = chip.lastElementChild.querySelector("button");
    open.id = "attachment-open";
    chip.id = "attachment";
    remove.id = "attachment-remove";
    open.querySelector("span > span").textContent = "Fix the login page";`),
      plain("#attachment svg", true),
      ...(there ?? []),
    ],
  },
  replica: specimen("attachment", "Attachment", [{ evaluate: `document.querySelector(".ui-attachment-remove svg").outerHTML = document.querySelector(".ui-attachment-preview svg").outerHTML` }, { wait: 200 }, ...(here ?? [])]),
  parts: [
    // Where one side draws the line between the halves before the button, the other has an unseen area that makes it easier to click. The chip's own marks compare the line.
    // Linear fills the whole chip when either half is hovered, and then each half covers its own side of it.
    ...(state !== "remove-hover" ? [{ name: "Chip", reference: "#attachment", replica: ".ui-attachment", compareWidth: true, ignore: ["background-color", "padding-left", ...gaps, ...inherited] }] : []),
    { name: "Open", reference: "#attachment-open", replica: ".ui-attachment", ignore: [...allBut("background-color"), "transition"] },
    { name: "Remove", reference: "#attachment-remove", replica: ".ui-attachment-remove", ignore: allBut("width", "padding-left", "padding-right", "color", "background-color", "outline-color", "outline-style", "outline-width", "outline-offset", ...radii) },
  ],
});
// The card for a link. Its words are swapped for neutral ones, and the author and the counts are left out.
const linkCard = (described = true) =>
  inChat(`
    const link = document.querySelector('[data-animated-popover-container] a[href*="/review/"], [data-animated-popover-container] a:has(> div > svg)');
    const [title, site] = link.querySelectorAll(":scope > div > div > span");
    link.closest("[data-animated-popover-container]").querySelector(":scope > div > div > div").id = "link-card";
    document.querySelector("#link-card").style.width = "521px";
    link.parentElement.style.width = "488px";
    link.parentElement.parentElement.parentElement.style.width = "500px";
    link.querySelector(":scope > div > div:last-child").remove();
    title.textContent = "Streaming responses from the edge";
    site.textContent = "example.com";
    site.style.order = 1;
    title.before(site);
    const details = link.nextElementSibling;
    const [first] = details.querySelectorAll("span");
    first.textContent = "Merged 3w ago";
    for (const other of [...first.parentElement.children].slice(1)) other.remove();
    if (${!described}) details.remove();
    for (const icon of link.querySelectorAll("svg")) { icon.innerHTML = '<path d="M5 2h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z"/>'; icon.style.fill = "currentColor"; }`);
// An issue named inside a text. It sits on the left so nothing wraps.
const mention = inChat(`
    const chip = document.querySelector("[class*=_mentionChip_]");
    chip.id = "mention";
    chip.lastElementChild.textContent = "example.com";`);

// Lists. The words are swapped for neutral ones, and what a replica has no place for is taken out.
const changedFiles = inChat(`
    const row = (name, width) => [...document.querySelectorAll("a[data-sidebar-file-key]")].find((link) => link.querySelector("span")?.textContent === name);
    const [first, deleted] = [row("release.yml"), [...document.querySelectorAll("a[data-sidebar-file-key]")].filter((link) => link.querySelector("span")?.textContent === "labeler.yml").at(-1)];
    first.id = "file-changed";
    deleted.id = "file-deleted";
    // The replica holds the folder before the name and shows it after.
    for (const link of [first, deleted]) {
      const [name, folder] = link.querySelectorAll("span");
      folder.textContent = "src/lib/";
      folder.style.order = 1;
      name.before(folder);
    }
    const selected = row("dependabot.yml");
    selected.id = "file-selected";
    selected.querySelector("span").textContent = "index.ts";
    for (const rest of [...selected.querySelectorAll("span")].slice(1)) rest.remove();`);
const withoutFolders = inChat(`for (const id of ["file-changed", "file-deleted"]) document.getElementById(id).querySelector("span").remove();`);
const groupedList = inChat(`
    const title = [...document.querySelectorAll("h3 span")].find((span) => span.textContent === "Todo");
    let header = title;
    while (!header.querySelector('[aria-label="Collapse group"]')) header = header.parentElement;
    header.id = "group-header";
    header.querySelector('[aria-label="Create new issue"]').parentElement.parentElement.remove();
    title.closest("h3").parentElement.previousElementSibling.remove();
    const row = [...document.querySelectorAll("a")].find((link) => link.querySelector('[aria-label="Select issue"]') && link.getBoundingClientRect().y > header.getBoundingClientRect().y);
    row.id = "group-row";
    const name = [...row.querySelectorAll("span")].findLast((span) => !span.children.length && getComputedStyle(span).fontWeight === "500");
    name.textContent = "Update the tests";
    const second = name.cloneNode();
    second.textContent = "Move a session";
    name.after(second);
    // Linear's row reaches 8px past its fill on either side. What's in front of the title is taken out, and the status keeps its place.
    for (const part of [row.querySelector('[aria-label*="riority"]').parentElement.parentElement, [...row.querySelectorAll("span")].find((span) => /^[A-Z]+-\\d+$/.test(span.textContent)).parentElement.closest("div")]) part.remove();
    const body = row.firstElementChild;
    for (const rest of [...body.children].slice(3)) rest.remove();
    body.children[2].querySelector("img")?.closest("div").parentElement.remove();
    body.children[1].style.visibility = "hidden";
    row.style.width = "552px";
    body.firstElementChild.style.marginLeft = "-8px";
    document.head.insertAdjacentHTML("beforeend", "<style>#group-row > div::before { left: 0 !important; right: 0 !important; width: auto !important }</style>");
    // Linear's scripts paint the hover fill, and they don't run here. Read in the live app: the same color, shown at once.
    document.head.insertAdjacentHTML("beforeend", "<style>#group-row:hover > div::before { opacity: 1 !important }</style>");`);
const subIssues = inChat(`
    const header = document.querySelector('[aria-label^="Collapse sub-issues"]');
    header.id = "sub-header";
    const row = [...document.querySelectorAll('[aria-label="Select issue"]')].map((box) => box.parentElement.parentElement.parentElement)[0];
    row.id = "sub-row";
    const name = [...row.querySelectorAll("span")].find((span) => !span.children.length && getComputedStyle(span).fontWeight === "500");
    name.textContent = "Update the tests";
    const status = row.querySelector("svg").closest("div").parentElement;
    status.style.visibility = "hidden";
    for (let part = name; part !== row; part = part.parentElement) while (part.nextElementSibling) part.nextElementSibling.remove();`);
const activity = inChat(`
    const entry = [...document.querySelectorAll("[data-history-entry-id]")].at(-1);
    entry.id = "entry";
    const words = entry.querySelector(":scope > span");
    const bold = document.createElement("b");
    bold.textContent = "Moved to Done";
    words.replaceChildren(bold);
    // The space around an entry is moved out of it, so it starts where the icon does. The line between icons covers two entries and was measured by hand.
    entry.style.padding = "0";
    entry.style.marginTop = "0";
    const icon = entry.firstElementChild;
    icon.style.margin = "1px 0 0 -11px";
    icon.style.paddingBlock = "0";
    icon.style.height = "14px";
    words.style.marginBlock = "-4px";
    icon.style.background = "none";
    document.head.insertAdjacentHTML("beforeend", "<style>#entry > div::after { content: none !important }</style>");`);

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
    slug: "button-group",
    state: "rest",
    reference: { page: "issue", setup: [plain('button[aria-label^="Navigate"] svg')] },
    replica: specimen("button-group", "ButtonGroup"),
    parts: [{ name: "Group", reference: 'div:has(> div > button[aria-label="Navigate down"])', replica: ".ui-button-group", ignore: [...inherited, "transition"] }],
  },
  {
    slug: "button-group",
    state: "primary",
    reference: { page: "new-issue" },
    replica: specimen("button-group", "ButtonGroupPrimary"),
    parts: [{ name: "Group", reference: 'div:has(> div > button[aria-label="More create options"])', replica: ".ui-button-group", ignore: [...inherited, "transition"] }],
  },
  {
    slug: "input",
    state: "rest",
    reference: { page: "settings-profile", setup: [{ evaluate: "document.querySelector('#title').value = ''" }] },
    replica: { url: "/fixture/input?size=normal&placeholder=Software%20engineer" },
    parts: [{ name: "Input", reference: "input#title", replica: ".ui-input" }],
  },
  {
    slug: "prompt-input",
    state: "empty",
    reference: { page: "comments", setup: [plain("[data-comment-input-editor-container] svg"), plainPhoto, realPlaceholder] },
    replica: specimen("prompt-input", "PromptInput"),
    parts: [{ name: "Box", reference: "[data-comment-input-editor-container]", replica: ".ui-prompt-input", compareWidth: true, ignore: [...gaps, ...inherited] }],
  },
  {
    slug: "fieldset",
    state: "rest",
    reference: { page: "settings-appearance" },
    replica: specimen("fieldset", "Fieldset"),
    parts: [{ name: "Legend", reference: "#interfaceAndTheme h3", replica: ".ui-fieldset-legend" }],
  },
  {
    slug: "textarea",
    state: "flat",
    reference: { page: "issue", setup: [{ evaluate: `{ const box = document.querySelector('[role=textbox][aria-label="Issue description"]'); for (const child of [...box.children].slice(1)) child.remove(); box.firstElementChild.textContent = "Menus show them on the right"; }` }] },
    replica: { url: "/fixture/textarea?variant=flat&defaultValue=Menus%20show%20them%20on%20the%20right" },
    // Chromium doesn't report the font drawn inside a field. The text's width still has to match, which it only does in the same font.
    parts: [{ name: "Text", reference: '[role=textbox][aria-label="Issue description"]', replica: ".ui-textarea", ignore: ["height", "min-height", "font-family"] }],
  },
  {
    slug: "separator",
    state: "rest",
    reference: { page: "settings-general" },
    replica: { url: "/fixture/separator" },
    parts: [{ name: "Line", reference: "#general section li::after", replica: ".ui-separator", ignore: ["width", ...inherited] }],
  },
  {
    slug: "input-group",
    state: "search",
    reference: { page: "settings-general", setup: [plain("form:has([data-search-input]) svg")] },
    replica: specimen("input-group", "InputGroup"),
    parts: [
      { name: "Field", reference: "input[data-search-input]", replica: ".ui-input-group", ignore: ["marks", "width", "padding-top", "padding-right", "padding-bottom", "padding-left", "font-weight", "font-size", "line-height"] },
      { name: "Inside", reference: "form:has(> [data-search-input])", replica: "div:has(> .ui-input-group)", ignore: ["height", "width", ...inherited] },
    ],
  },
  {
    slug: "label",
    state: "rest",
    reference: { page: "settings-profile" },
    replica: { url: "/fixture/label?children=Full%20name" },
    parts: [{ name: "Label", reference: '[id="profileDetails.fullName"] label', replica: ".ui-label" }],
  },
  {
    slug: "text",
    state: "title",
    reference: { page: "issue", setup: [words('[role=textbox][aria-label="Issue title"] p, [role=textbox][aria-label="Issue title"]', "Polish keyboard shortcut hints")] },
    replica: { url: "/fixture/text?variant=title2&children=Polish%20keyboard%20shortcut%20hints" },
    parts: [{ name: "Text", reference: '[role=textbox][aria-label="Issue title"] > *', replica: ".ui-text", ignore: ["height"] }],
  },
  {
    slug: "text",
    state: "heading",
    reference: { page: "settings-appearance" },
    replica: { url: "/fixture/text?variant=heading&children=Interface%20and%20theme" },
    parts: [{ name: "Text", reference: "#interfaceAndTheme h3", replica: ".ui-text" }],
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
    slug: "tag",
    state: "small",
    reference: { page: "issues" },
    replica: { url: "/fixture/tag?size=small&color=%23bb87fc&children=Feature" },
    parts: [{ name: "Tag", reference: '[data-list-grid-column=title] [data-disabled=false]:has(span:text-is("Feature"))', replica: ".ui-tag", ignore: gaps }],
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
    slug: "breadcrumbs",
    state: "rest",
    reference: { page: "issue" },
    replica: specimen("breadcrumbs", "Breadcrumbs"),
    parts: [{ name: "Link", reference: 'a:has(span:text-is("Issues")):not([data-active])', replica: ".ui-breadcrumbs-link", ignore: inherited }],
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
    slug: "table",
    state: "rest",
    reference: { page: "members", setup: [plain("[data-list-row] svg, div:has(> [data-list-grid-column=joined]) svg"), { evaluate: 'for (const row of [...document.querySelectorAll("[data-list-row]")].slice(1)) row.remove()' }] },
    replica: specimen("table", "Table"),
    parts: [
      { name: "Header", reference: "div:has(> [data-list-grid-column=joined]):not([data-list-row])", replica: ".ui-table-header .ui-table-row", ignore: inherited },
      { name: "Row", reference: "[data-list-row]", replica: ".ui-table-body .ui-table-row", ignore: [...gaps, ...radii, ...inherited] },
    ],
  },
  {
    slug: "empty",
    state: "rest",
    // The drawing is Linear's artwork, so both sides leave the same empty space for it.
    reference: { page: "drafts", setup: [{ evaluate: `{ const art = document.querySelector('svg[viewBox="0 0 132 130"]'); art.innerHTML = ""; art.parentElement.style.cssText = "flex: none; width: 360px; height: 219.5px; padding: 32px 16px"; }` }] },
    replica: specimen("empty", "Empty"),
    parts: [{ name: "Empty", reference: 'div:has(> span:text-is("No active drafts"))', replica: ".ui-empty", ignore: ["width", "height", "padding-top", "padding-right", "padding-bottom", "padding-left"] }],
  },
  {
    slug: "settings",
    state: "rest",
    reference: { page: "settings-general", setup: [{ evaluate: "for (const row of document.querySelectorAll('[id=\"general.defaultHomeView\"], [id=\"general.displayNames\"], [id=\"general.sendCommentOn\"], [id=\"general.sendAgentMessageOn\"], li:has(#microphone-priority)')) row.remove(); document.querySelector('[id=\"general.convertTextEmoticons\"] label + span, [id=\"general.convertTextEmoticons\"] span').textContent = 'Strings will be converted'" }] },
    replica: specimen("settings", "Settings"),
    parts: [{ name: "Group", reference: "#general section", replica: ".ui-settings-group", ignore: inherited }],
  },
  {
    slug: "settings-layout",
    state: "nav",
    reference: { page: "settings-general", setup: [plain('section[aria-label="Preferences"] svg')] },
    replica: specimen("settings-layout", "SettingsLayout"),
    parts: [{ name: "Group", reference: 'section[aria-label="Preferences"]', replica: ".ui-settings-layout-nav-group", ignore: inherited }],
  },
  {
    slug: "settings-layout",
    state: "item",
    reference: { page: "settings-general", setup: [plain('section[aria-label="Preferences"] svg')] },
    replica: specimen("settings-layout", "SettingsLayout"),
    parts: [{ name: "Item", reference: 'section[aria-label="Preferences"] button >> nth=1', replica: ".ui-settings-layout-nav-item >> nth=1", ignore: [...gaps, "min-height", "font-weight"] }],
  },
  {
    slug: "settings-layout",
    state: "title",
    reference: { page: "settings-appearance" },
    replica: specimen("settings-layout", "SettingsLayoutTitle"),
    parts: [{ name: "Title", reference: '#preferences-content span:text-is("Appearance")', replica: ".ui-settings-layout-title" }],
  },
  {
    slug: "card",
    state: "rest",
    reference: { page: "settings-general" },
    parts: [{ name: "Card", reference: "#general section", replica: ".ui-card", ignore: ["marks", "height", "padding-top", "padding-right", "padding-bottom", "padding-left", "row-gap", "column-gap", ...inherited] }],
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
    slug: "link",
    state: "rest",
    reference: loginPage,
    replica: fixture("/fixture/link?specimen=Link"),
    parts: [{ name: "Link", reference: signUp, replica: ".ui-link", ignore: ["height", "line-height"] }],
  },
  {
    slug: "link",
    state: "hover",
    reference: hovered(loginPage, signUp),
    replica: hovered(fixture("/fixture/link?specimen=Link"), ".ui-link"),
    parts: [{ name: "Link", reference: signUp, replica: ".ui-link", ignore: ["height", "line-height"] }],
  },
  {
    slug: "link",
    state: "focus-visible",
    reference: tabbed(loginPage, signUp),
    replica: tabbed(fixture("/fixture/link?specimen=Link"), ".ui-link"),
    parts: [{ name: "Link", reference: signUp, replica: ".ui-link", ignore: ["height", "line-height"] }],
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
    slug: "command-palette",
    state: "open",
    reference: { page: "command", setup: [plain("[role=listbox] [role=option] > div[aria-hidden] > svg"), { evaluate: commandsUpTo("Create view…") }] },
    replica: specimen("command-palette", "CommandPalette", [{ click: "button" }, { waitFor: ".ui-command-palette-input" }, { wait: 600 }]),
    parts: [{ name: "Popup", reference: "div[data-focus-trap-active]:has(> div > [data-action-menu-input])", replica: ".ui-command-palette" }],
    motion: moving("command-menu", [{ click: "button" }]),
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
    slug: "kbd",
    state: "menu",
    reference: { page: "selected" },
    replica: { url: "/fixture/kbd?children=X" },
    parts: [{ name: "Kbd", reference: `${tooltip} kbd`, replica: ".ui-kbd" }],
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
    slug: "spinner",
    state: "rest",
    reference: { page: "settings-general", setup: caret },
    replica: specimen("spinner", "Spinner"),
    parts: [{ name: "Caret", reference: "div.sx-2zf0mg", replica: ".ui-spinner", ignore: inherited }],
    motion: { part: "Caret", reference: [{ evaluate: replay("div.sx-2zf0mg") }], replica: [{ evaluate: replay(".ui-spinner") }] },
  },
  {
    slug: "spinner",
    state: "shown",
    reference: { page: "settings-general", setup: [...caret, { evaluate: show("div.sx-2zf0mg") }] },
    replica: specimen("spinner", "Spinner", [{ evaluate: show(".ui-spinner") }]),
    parts: [{ name: "Caret", reference: "div.sx-2zf0mg", replica: ".ui-spinner", ignore: inherited }],
  },
  {
    slug: "banner",
    state: "rest",
    reference: { page: "settings-new-team", setup: [plain("section:has(figure) figure svg")] },
    replica: specimen("banner", "Banner"),
    parts: [{ name: "Banner", reference: "section:has(> ul figure)", replica: ".ui-banner", ignore: [...gaps, "padding-top", "padding-right", "padding-bottom", "padding-left", ...inherited] }],
  },
  {
    slug: "bar-list",
    state: "rest",
    reference: { page: "details", setup: [words("[data-contextual-menu]:has(> [role=button] > [data-list-grid-column=label]) span[aria-label] span", "Design"), { evaluate: `for (const dot of document.querySelectorAll("[data-list-grid-column=label] > [aria-hidden]")) dot.style.backgroundColor = "#888"; for (const link of document.querySelectorAll("[data-list-grid-column=label] > button")) link.remove()` }] },
    replica: specimen("bar-list", "BarList"),
    parts: [{ name: "Row", reference: "div[role=button]:has(> [data-list-grid-column=label])", replica: ".ui-bar-list-item", ignore: [...gaps, ...inherited, "outline", "transition", "background-color"] }],
  },
  {
    slug: "data-table",
    state: "sorted",
    reference: { page: "settings-teams", setup: [plain('button[aria-label^="Order by"] svg', true)] },
    replica: specimen("data-table", "DataTable", [{ click: ".ui-data-table-sort" }, { mouse: [4, 4] }, { evaluate: squareSort }, { evaluate: "document.activeElement?.blur()" }, { wait: 300 }]),
    parts: [{ name: "Heading", reference: 'button[aria-label^="Order by Name"]', replica: ".ui-data-table-sort", ignore: inherited }],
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
  ...(["rest", "toolbar"] as const).map(
    (state): Target => ({
      slug: "code-block",
      state,
      foreignFont: "Berkeley Mono",
      reference: { page: "code", setup: state === "rest" ? neutralCode : [...neutralCode, { hover: codeBlock }, { wait: 300 }] },
      replica: specimen("code-block", "CodeBlock", state === "rest" ? [] : [{ hover: ".ui-code-block" }, { wait: 300 }]),
      parts:
        state === "rest"
          ? [
              { name: "Block", reference: codeBlock, replica: ".ui-code-block", ignore: inherited },
              { name: "Code", reference: `${codeBlock} > code`, replica: ".ui-code-block-content code", ignore: ["width", "height", "padding-top", "padding-bottom"] },
            ]
          : [{ name: "Toolbar", reference: `${codeBlock} [role=toolbar]`, replica: ".ui-code-block-header", ignore: [...gaps, ...inherited] }],
    }),
  ),
  {
    slug: "message",
    state: "user",
    reference: { page: "agent", setup: [said, plain("#user-message svg"), { hover: "#user-message" }, { wait: 300 }] },
    replica: specimen("message", "MessageUser", [{ hover: ".ui-message-content" }, { wait: 300 }]),
    parts: [
      { name: "Message", reference: "#user-message", replica: ".ui-message", ignore: ["height", ...gaps, ...inherited] },
      { name: "Bubble", reference: "#user-message > div", replica: ".ui-message-content", compareWidth: true, ignore: ["font-feature-settings", "letter-spacing", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "message",
    state: "agent",
    reference: { page: "agent", setup: [said, plain("#agent-controls svg"), { hover: "#agent-message" }, { wait: 300 }] },
    replica: specimen("message", "Message", [{ hover: ".ui-message-content" }, { wait: 300 }]),
    parts: [
      { name: "Text", reference: "#agent-message", replica: ".ui-message-content", ignore: ["width", "height", "padding-left", ...gaps] },
      { name: "Actions", reference: "#agent-controls", replica: ".ui-message-actions", ignore: ["width", ...inherited] },
    ],
  },
  {
    slug: "message",
    state: "action",
    reference: { page: "agent", setup: [said, plain("#agent-controls svg"), { hover: "#agent-message" }, { wait: 300 }] },
    replica: specimen("message", "Message", [{ hover: ".ui-message-content" }, { wait: 300 }]),
    parts: [{ name: "Action", reference: "#agent-controls button", replica: ".ui-message-action", ignore: [...inherited, "padding-left", "padding-right"] }],
  },
  {
    slug: "reasoning",
    state: "open",
    reference: { page: "agent", setup: [workedOpen] },
    replica: specimen("reasoning", "Reasoning"),
    parts: [
      { name: "Trigger", reference: worked, replica: ".ui-reasoning-trigger", ignore: inherited },
      { name: "Content", reference: "#worked-body", replica: ".ui-reasoning-content", ignore: ["width", "height", "transition", ...gaps] },
    ],
  },
  {
    slug: "tool",
    state: "open",
    foreignFont: "Berkeley Mono",
    reference: { page: "tool", setup: [steps] },
    replica: specimen("tool", "Tool"),
    parts: [
      { name: "Trigger", reference: '[role=button]:has-text("Used 5 tools")', replica: ".ui-tool-trigger", ignore: inherited },
      { name: "Card", reference: "#tool-steps", replica: ".ui-tool-content", ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", "transition", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "chat",
    state: "rest",
    reference: {
      page: "chat",
      setup: [
        inChat(`
    const title = [...document.querySelectorAll("span")].find((span) => span.textContent === "New chat" && !span.children.length && span.getBoundingClientRect().x > 800);
    let header = title;
    while (getComputedStyle(header).borderBottomWidth === "0px") header = header.parentElement;
    header.id = "chat-header";
    header.parentElement.parentElement.parentElement.id = "chat-panel";
    for (const other of header.querySelectorAll("button, a")) other.remove();
    let icon = header.querySelector("svg");
    while (!icon.parentElement.contains(title)) icon = icon.parentElement;
    icon.remove();
    for (const rest of [...header.parentElement.children]) if (rest !== header) rest.remove();`),
      ],
    },
    replica: specimen("chat", "Chat"),
    parts: [
      { name: "Panel", reference: "#chat-panel", replica: ".ui-chat", ignore: [...gaps, ...inherited] },
      { name: "Header", reference: "#chat-header", replica: ".ui-chat-header", ignore: [...gaps, ...inherited] },
    ],
  },
  {
    slug: "chat",
    state: "latest",
    reference: { page: "agent", setup: [plain(`${latest} svg`)] },
    replica: specimen("chat", "ChatLatest", [{ evaluate: "document.querySelector('.ui-chat-viewport').scrollTop = 0" }, { waitFor: ".ui-chat-scroll-button" }, { wait: 500 }]),
    parts: [{ name: "Button", reference: latest, replica: ".ui-chat-scroll-button", compareWidth: true, ignore: gaps }],
  },
  {
    slug: "model-selector",
    state: "rest",
    reference: { page: "agent", setup: [inChat(named)] },
    replica: specimen("model-selector", "ModelSelector"),
    parts: [{ name: "Trigger", reference: modelTrigger, replica: ".ui-model-selector-trigger", compareWidth: true, ignore: gaps }],
  },
  {
    slug: "model-selector",
    state: "open",
    // Linear's menu also has a search field, an effort slider and a switch. The slider is compared on its own.
    reference: { page: "model", setup: [inChat(`for (const row of [...document.querySelector("${modelMenu}").children]) if (row.getAttribute("role") !== "listbox") row.remove(); document.querySelector("${modelMenu}").style.height = "auto"; ${named}`)] },
    replica: specimen("model-selector", "ModelSelector", [{ click: ".ui-model-selector-trigger" }, { waitFor: ".ui-model-selector-popup" }, { hover: ".ui-model-selector-item" }, { wait: 500 }]),
    parts: [{ name: "Popup", reference: modelMenu, replica: ".ui-model-selector-popup", compareWidth: true, ignore: ["height", "padding-top", "padding-bottom", "transition", ...gaps, ...inherited] }],
  },
  ...(["changed", "deleted"] as const).map(
    (state): Target => ({
      slug: "files-changed",
      state,
      reference: { page: "diff", setup: [changedFiles, plain(`#file-${state} svg`, true)] },
      replica: specimen("files-changed", "FilesChanged"),
      parts: [{ name: "File", reference: `#file-${state}`, replica: `.ui-files-changed-file:nth-child(${state === "changed" ? 1 : 2})`, compareWidth: true, ignore: ["margin-left", ...gaps, ...inherited] }],
    }),
  ),
  ...(["changed", "deleted", "selected"] as const).map(
    (state): Target => ({
      slug: "file-tree",
      state,
      reference: { page: "diff", setup: [changedFiles, withoutFolders, plain(`#file-${state} svg`, true)] },
      replica: specimen("file-tree", "FileTree"),
      parts: [{ name: "File", reference: `#file-${state}`, replica: `.ui-file-tree-file:nth-child(${["changed", "deleted", "selected"].indexOf(state) + 1})`, compareWidth: true, ignore: ["margin-left", ...gaps, ...inherited] }],
    }),
  ),
  {
    slug: "queue",
    state: "open",
    reference: { page: "grouped", setup: [groupedList] },
    replica: specimen("queue", "Queue"),
    parts: [
      { name: "Header", reference: "#group-header", replica: ".ui-queue-section-trigger", compareWidth: true, ignore: ["margin-left", "margin-right", "padding-left", ...gaps, ...inherited] },
      { name: "Row", reference: "#group-row > div", replica: ".ui-queue-item", compareWidth: true, ignore: ["min-height", "padding-left", "padding-right", "transition", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "plan",
    state: "open",
    reference: { page: "subissues", setup: [subIssues] },
    replica: specimen("plan", "Plan"),
    parts: [
      { name: "Trigger", reference: "#sub-header", replica: ".ui-plan-trigger", ignore: ["width", ...gaps] },
      { name: "Step", reference: "#sub-row", replica: ".ui-plan-step", compareWidth: true, ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "chain-of-thought",
    state: "open",
    reference: { page: "activity", setup: [activity, plain("#entry > div svg", true)] },
    replica: specimen("chain-of-thought", "ChainOfThought"),
    parts: [
      { name: "Step", reference: "#entry", replica: ".ui-chain-of-thought-step:last-child", ignore: ["width", "margin-top", "margin-bottom", "margin-left", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "chain-of-thought",
    state: "trigger",
    reference: { page: "agent", setup: [workedOpen] },
    replica: specimen("chain-of-thought", "ChainOfThought"),
    parts: [{ name: "Trigger", reference: worked, replica: ".ui-chain-of-thought-trigger", ignore: inherited }],
  },
  {
    slug: "shimmer",
    state: "rest",
    // Linear's own class for an agent at work, on a line of its chat. It's only on screen while an agent runs.
    reference: {
      page: "agent",
      setup: [
        inChat(`
    const line = document.createElement("span");
    line.id = "shimmer";
    line.textContent = "Thinking…";
    line.className = "sx-18qrbk5 sx-akli9p sx-1xsqp64 sx-1ta4xzc sx-19co3pv sx-g7jpbn sx-16b03yj sx-1xixsfh sx-w5tl60 sx-a4qsjk";
    [...document.querySelectorAll("span")].find((label) => !label.children.length && label.textContent.startsWith("Used ")).replaceChildren(line);`),
      ],
    },
    replica: specimen("shimmer", "Shimmer"),
    parts: [{ name: "Text", reference: "#shimmer", replica: ".ui-shimmer", ignore: gaps }],
  },
  {
    slug: "suggestion",
    state: "rest",
    // The button that hides a suggestion has no place in the replica.
    reference: {
      page: "suggestions",
      setup: [
        inChat(`
    const link = document.querySelector("section[aria-label=Suggestions] li a");
    link.id = "suggestion";
    link.nextElementSibling.remove();
    link.parentElement.parentElement.id = "suggestion-row";
    link.querySelector("span > span").textContent = "Update the tests";`),
        plain("#suggestion svg", true),
      ],
    },
    replica: specimen("suggestion", "Suggestion"),
    // Linear puts the fill on the row and everything else on the link inside it.
    parts: [
      { name: "Row", reference: "#suggestion-row", replica: ".ui-suggestion", compareWidth: true, ignore: allBut("background-color", "border-top-left-radius", "height", "marks") },
      { name: "Link", reference: "#suggestion", replica: ".ui-suggestion", compareWidth: true, ignore: ["background-color", "padding-right", ...inherited.filter((property) => property !== "color")] },
    ],
  },
  attached("rest", []),
  attached("open-hover", [[{ hover: "#attachment-open" }, { wait: 400 }], [{ hover: ".ui-attachment-name" }, { wait: 400 }]]),
  attached("remove-hover", [[{ hover: "#attachment-remove" }, { wait: 400 }], [{ hover: ".ui-attachment-remove" }, { wait: 400 }]]),
  attached("remove-focus-visible", [[{ press: "Shift" }, { focus: "#attachment-remove" }, { wait: 400 }], [{ press: "Shift" }, { focus: ".ui-attachment-remove" }, { wait: 400 }]]),
  {
    slug: "link-preview",
    state: "rest",
    reference: { page: "linked", setup: [linkCard()] },
    replica: specimen("link-preview", "LinkPreview"),
    parts: [{ name: "Card", reference: "#link-card", replica: ".ui-link-preview", compareWidth: true, ignore: ["padding-top", "padding-right", "padding-bottom", "padding-left", ...gaps, ...inherited] }],
  },
  {
    slug: "link-preview",
    state: "short",
    // Only the link inside the card reacts. In the replica the whole card is the link, and the same part of it reacts.
    reference: { page: "linked", setup: [linkCard(false)] },
    replica: specimen("link-preview", "LinkPreviewShort"),
    parts: [{ name: "Link", reference: "#link-card a", replica: ".ui-link-preview-content", compareWidth: true, ignore: ["padding-left", ...gaps, ...inherited] }],
  },
  {
    slug: "inline-citation",
    state: "rest",
    reference: { page: "hovercard", setup: [mention, plain("#mention svg", true)] },
    replica: specimen("inline-citation", "InlineCitation"),
    parts: [{ name: "Trigger", reference: "#mention", replica: ".ui-inline-citation-trigger", compareWidth: true }],
  },
  {
    slug: "inline-citation",
    state: "open",
    reference: {
      page: "hovercard",
      setup: [
        { evaluate: neutralCard },
        // A source has an address, a title and a line about it. The card's other details are left out.
        inChat(`
    const card = document.querySelector('[data-animated-popover-container]');
    card.querySelector('button[aria-label="Copy"]').firstChild.textContent = "example.com";
    card.querySelector('a[href*="/profiles/"]').closest("button, [data-menu-open], a").remove();
    for (const icon of card.querySelectorAll("svg")) icon.remove();
    const project = card.querySelector('a[href*="/project/"]');
    project.remove();`),
      ],
    },
    replica: specimen("inline-citation", "InlineCitation", [{ hover: ".ui-inline-citation-trigger" }, { wait: 1200 }]),
    motion: moving("hover-card", [{ hover: ".ui-inline-citation-trigger" }], away, away),
    parts: [{ name: "Popup", reference: '[data-animated-popover-container] div:has(> div > div > div > div > span > div > button[aria-label^="Copy"])', replica: ".ui-inline-citation-popup", compareWidth: true, ignore: surface.filter((property) => property !== "marks") }],
  },
  {
    slug: "connector",
    state: "rest",
    // The app's logo stays blank. Its place is still measured.
    reference: { page: "integrations", setup: [inChat(`const card = document.querySelector('a[aria-label="GitHub"]').parentElement; card.id = "connector"; card.querySelector("img").style.visibility = "hidden";`)] },
    replica: specimen("connector", "Connector"),
    parts: [{ name: "Connector", reference: "#connector", replica: ".ui-connector", ignore: ["width", ...gaps, ...inherited] }],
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
    slug: "skeleton",
    state: "text",
    reference: { page: "parts", setup: [frozen] },
    replica: specimen("skeleton", "Skeleton", [frozen]),
    parts: [{ name: "Skeleton", reference: "#skeleton > div", replica: ".ui-skeleton", compareWidth: true, ignore: inherited }],
  },
  {
    slug: "checkpoint",
    state: "rest",
    reference: { page: "parts" },
    replica: specimen("checkpoint", "Checkpoint"),
    parts: [
      { name: "Checkpoint", reference: "#checkpoint > div > div", replica: ".ui-checkpoint", compareWidth: true, ignore: ["margin-top", "margin-bottom", ...gaps] },
    ],
  },
  {
    slug: "task",
    state: "open",
    reference: { page: "rows" },
    replica: specimen("task", "Task"),
    parts: [
      { name: "Task", reference: "#task2 > div > div", replica: ".ui-task", compareWidth: true, ignore: inherited },
      { name: "Trigger", reference: "#task2 [role=button]", replica: ".ui-task-trigger", compareWidth: true, ignore: [...gaps, ...inherited] },
      { name: "Title", reference: "#task2 [role=button] span", replica: ".ui-task-title", compareWidth: true },
      { name: "Content", reference: "#task2 [role=button] + div, #task2 > div > div > div:nth-child(2) > div > div", replica: ".ui-task-content", compareWidth: true, ignore: ["transition", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "subagent",
    state: "open",
    reference: { page: "rows" },
    replica: specimen("subagent", "Subagent"),
    parts: [
      { name: "Subagent", reference: "#run > div > div", replica: ".ui-subagent", compareWidth: true, ignore: inherited },
      { name: "Trigger", reference: "#run [role=button]", replica: ".ui-subagent-trigger", compareWidth: true, ignore: [...gaps, ...inherited] },
      { name: "Title", reference: "#run [role=button] span", replica: ".ui-subagent-title", compareWidth: true },
      { name: "Content", reference: "#run > div > div > div:nth-child(2) > div > div", replica: ".ui-subagent-content", compareWidth: true, ignore: ["transition", ...gaps, ...inherited] },
    ],
  },
  {
    slug: "question",
    state: "rest",
    reference: { page: "parts", setup: [noDismiss] },
    replica: specimen("question", "Question"),
    parts: [
      { name: "Question", reference: "#ask > div", replica: ".ui-question", compareWidth: true, ignore: inherited },
      { name: "Header", reference: "#ask > div > div", replica: ".ui-question-header", compareWidth: true, ignore: inherited },
      { name: "Options", reference: "#ask [role=group]", replica: ".ui-question-options", compareWidth: true, ignore: inherited },
      { name: "Option", reference: "#ask [role=group] button", replica: ".ui-question-option", compareWidth: true },
    ],
  },
  {
    slug: "question",
    state: "option-focus",
    reference: { page: "parts", setup: [noDismiss, { focus: "#ask [role=group] button" }, { wait: 400 }] },
    replica: specimen("question", "Question", [{ press: "Tab" }, { wait: 400 }]),
    parts: [{ name: "Option", reference: "#ask [role=group] button", replica: ".ui-question-option", compareWidth: true }],
  },
  {
    slug: "confirmation",
    state: "rest",
    reference: { page: "parts" },
    replica: specimen("confirmation", "Confirmation"),
    parts: [
      { name: "Confirmation", reference: "#ask-inline > div", replica: ".ui-confirmation", compareWidth: true, ignore: inherited },
      { name: "Actions", reference: "#ask-inline > div > div:last-child", replica: ".ui-confirmation-actions", compareWidth: true, ignore: ["margin-top", ...inherited] },
      { name: "Button", reference: "#ask-inline button", replica: ".ui-button", compareWidth: true, ignore: ["padding-left", "padding-right", ...gaps] },
    ],
  },
  {
    slug: "voice-message",
    state: "rest",
    reference: { page: "parts", setup: [soundOnly, plain("#audio svg")] },
    replica: specimen("voice-message", "VoiceMessage", [plain(".ui-voice-message svg")]),
    parts: [
      { name: "Play", reference: "#audio button", replica: ".ui-voice-message-play", compareWidth: true, ignore: gaps },
      { name: "Player", reference: "#audio > div > div", replica: ".ui-voice-message", compareWidth: true, ignore: [...gaps, ...inherited] },
      { name: "Track", reference: "#audio > div > div > div > div", replica: ".ui-voice-message-waveform", compareWidth: true, ignore: ["transition", "marks", "background-color", "fill", ...inherited] },
      { name: "Duration", reference: "#audio > div > div > div > span", replica: ".ui-voice-message-duration" },
    ],
  },
  {
    slug: "context",
    state: "ring",
    reference: { page: "parts" },
    replica: specimen("context", "Context"),
    parts: [
      { name: "Ring", reference: "#ring > div", replica: ".ui-context-ring", compareWidth: true, ignore: inherited },
      { name: "Used", reference: "#ring circle", replica: ".ui-context-ring-value", ignore: allBut("stroke-width") },
    ],
  },
  {
    slug: "context",
    state: "total",
    reference: { page: "parts" },
    replica: specimen("context", "Context", [{ hover: ".ui-context-trigger" }, { wait: 800 }]),
    parts: [{ name: "Total", reference: "#usage dl > div", replica: ".ui-context-header", compareWidth: true, ignore: inherited }],
  },
  {
    slug: "context",
    state: "row",
    reference: { page: "parts" },
    replica: specimen("context", "Context", [{ hover: ".ui-context-trigger" }, { wait: 800 }]),
    parts: [
      { name: "Row", reference: "#usage dl > div:nth-child(2)", replica: ".ui-context-row", compareWidth: true, ignore: inherited },
      { name: "Rows", reference: "#usage dl", replica: ".ui-context-rows", compareWidth: true, ignore: ["marks", "height", ...inherited] },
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
  {
    slug: "terminal",
    state: "rest",
    foreignFont: "Berkeley Mono",
    reference: { page: "terminal", setup: [terminalText] },
    replica: specimen("terminal", "Terminal"),
    parts: [
      { name: "Terminal", reference: "#terminal > div", replica: ".ui-terminal", compareWidth: true, ignore: ["marks", "height", ...gaps, ...inherited] },
      { name: "Output", reference: '#terminal [data-row="2"]', replica: ".ui-terminal-output", ignore: ["margin-top", "color", "overflow-x", "overflow-y"] },
    ],
  },
  {
    slug: "line-chart",
    state: "tooltip",
    reference: { page: "parts" },
    replica: specimen("line-chart", "ChartLine"),
    parts: [
      { name: "Tooltip", reference: "#chart-line-hover div[style*=contents] > div", replica: ".ui-chart-tooltip", compareWidth: true, ignore: [...gaps, ...inherited] },
      { name: "Swatch", reference: "#chart-line-hover div[style*=contents] > div > div:nth-child(2) > div", replica: ".ui-chart-tooltip-indicator", compareWidth: true, ignore: inherited },
      { name: "Series", reference: "#chart-line-hover div[style*=contents] > div > div:nth-child(2) span", replica: ".ui-chart-tooltip-name", ignore: ["line-height"] },
      { name: "Value", reference: "#chart-line-hover div[style*=contents] > div > div:nth-child(2) > div:nth-child(3) span", replica: ".ui-chart-tooltip-value", ignore: ["line-height", "padding-left"] },
    ],
  },
  ...[
    { slug: "line-chart", name: "ChartLine", chart: "#chart-line" },
    { slug: "area-chart", name: "ChartArea", chart: "#chart-area" },
    { slug: "bar-chart", name: "ChartStack", chart: "#chart-stack" },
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
    slug: "voice-message",
    state: "speed",
    reference: { page: "checks", setup: [playerColours] },
    replica: specimen("voice-message", "VoiceSpeed"),
    parts: [{ name: "Speed", reference: "#speed button", replica: ".ui-voice-message-speed", compareWidth: true, ignore: ["margin-top", "margin-bottom"] }],
  },
  {
    slug: "sources",
    state: "open",
    reference: { page: "sources", setup: [plain("#sources svg", true), plain("[role=dialog] li svg:first-child"), noCount] },
    replica: specimen("sources", "Sources", [siteFirst]),
    parts: [
      { name: "Source", reference: "[role=dialog] li a", replica: ".ui-sources-source", compareWidth: true, ignore: [...gaps, ...inherited] },
      { name: "List", reference: "div:has(> [role=dialog] > ul)", replica: ".ui-sources-content", compareWidth: true, ignore: [...surface, "transition"] },
      { name: "Site", reference: "[role=dialog] li a > span > span", replica: ".ui-sources-source-description" },
      { name: "Title", reference: "[role=dialog] li a > span:last-child", replica: ".ui-sources-source-title", compareWidth: true },
      { name: "Trigger", reference: "#sources button", replica: ".ui-sources-trigger", compareWidth: true },
    ],
  },
  {
    slug: "sources",
    state: "closed",
    reference: { page: "checks", setup: [plain("#sources svg", true), noCount] },
    replica: specimen("sources", "Sources", [{ click: ".ui-sources-trigger" }, { mouse: [600, 600] }, { wait: 400 }]),
    parts: [{ name: "Trigger", reference: "#sources button", replica: ".ui-sources-trigger", compareWidth: true }],
  },
  {
    slug: "tag-input",
    state: "filled",
    reference: { page: "checks", setup: [plain("#people svg", true), labelMutedIcons] },
    replica: specimen("tag-input", "TagInput"),
    parts: [
      { name: "Field", reference: "#people > div", replica: ".ui-tag-input", compareWidth: true, ignore: [...gaps, ...inherited, "marks"] },
      { name: "Chip", reference: "[data-chip]", replica: ".ui-tag-input-chip", compareWidth: true, ignore: inherited },
      { name: "Name", reference: "[data-chip] > span", replica: ".ui-tag-input-chip-label", compareWidth: true },
      { name: "Remove", reference: "[data-chip] button", replica: ".ui-tag-input-chip-remove", compareWidth: true, ignore: inherited },
      { name: "Second", reference: "#people > div > div > div:nth-child(2) > span", replica: ".ui-tag-input-chip:nth-of-type(2)", compareWidth: true, ignore: inherited },
    ],
  },
  {
    slug: "tag-input",
    state: "empty",
    reference: { page: "checks" },
    replica: specimen("tag-input", "TagInputEmpty"),
    parts: [
      { name: "Field", reference: "#people-empty > div", replica: ".ui-tag-input", compareWidth: true, ignore: [...gaps, ...inherited] },
      { name: "Input", reference: "#people-empty input", replica: ".ui-tag-input-input", compareWidth: true, ignore: ["margin-bottom"] },
    ],
  },
  {
    slug: "test-results",
    state: "bar",
    reference: { page: "checks" },
    replica: specimen("test-results", "TestResults"),
    // Linear rounds the outer ends of the first and last segment. The replica's bar cuts its ends round instead, which draws the same.
    parts: [
      { name: "Failed", reference: "#checks > div > div > div:nth-child(1) > div", replica: ".ui-test-results-segment[data-status=failed]", compareWidth: true, ignore: [...radii, ...inherited, "transition"] },
      { name: "Skipped", reference: "#checks > div > div > div:nth-child(2) > div", replica: ".ui-test-results-segment[data-status=skipped]", compareWidth: true, ignore: [...radii, ...inherited, "transition"] },
      { name: "Passed", reference: "#checks > div > div > div:nth-child(3) > div", replica: ".ui-test-results-segment[data-status=passed]", compareWidth: true, ignore: [...radii, ...inherited, "transition"] },
      { name: "Swatch", reference: `${breakdown} > div > div`, replica: ".ui-test-results-count::before", compareWidth: true, ignore: ["display", "content", "transition", "marks", ...inherited] },
      { name: "Count", reference: `${breakdown} > div > span`, replica: ".ui-test-results-count", ignore: allBut("font-size", "font-weight", "font-family") },
    ],
  },
  {
    slug: "test-results",
    state: "log",
    foreignFont: "Berkeley Mono",
    reference: { page: "checks", setup: [noBreakdown] },
    replica: specimen("test-results", "TestResults"),
    parts: [
      { name: "Log", reference: "#steps-log > div", replica: ".ui-test-results-suites", ignore: ["marks", "height", "margin-bottom", ...inherited] },
      { name: "Suite", reference: "#steps-log button", replica: ".ui-test-results-suite-trigger", ignore: ["marks", "width", "display", ...inherited] },
      { name: "Suite name", reference: "#steps-log button > span:nth-child(3)", replica: ".ui-test-results-suite-name", ignore: ["width", "marks"] },
      { name: "Passed", reference: "[data-step=success] > span", replica: ".ui-test-results-test[data-status=passed] .ui-test-results-indicator", ignore: allBut("color") },
      { name: "Failed", reference: "[data-step=failure] > span", replica: ".ui-test-results-test[data-status=failed] .ui-test-results-indicator", ignore: allBut("color") },
      { name: "Test", reference: "[data-step=success] > span:nth-child(3)", replica: ".ui-test-results-test-name", ignore: ["width", "marks"] },
      { name: "Duration", reference: "[data-step=success] > span:nth-child(4)", replica: ".ui-test-results-test-duration", ignore: ["margin-left", "marks"] },
      { name: "Error row", reference: "[data-line=error]", replica: ".ui-test-results-error", ignore: ["marks", "width", "display", "padding-left", ...gaps, ...inherited] },
      { name: "Dot", reference: "[data-line=error] > span:nth-child(2)::before", replica: ".ui-test-results-error::before", compareWidth: true, ignore: ["display", "content", "transition", "marks", ...inherited] },
      { name: "Error", reference: "[data-line=error] > div", replica: ".ui-test-results-error", ignore: allBut("color", "font-size", "font-weight", "line-height") },
    ],
  },
  {
    slug: "stack-trace",
    state: "open",
    foreignFont: "Berkeley Mono",
    reference: { page: "checks", setup: [noBreakdown] },
    replica: specimen("stack-trace", "StackTrace"),
    parts: [
      { name: "Log", reference: "#steps-log > div", replica: ".ui-stack-trace", compareWidth: true, ignore: ["marks", "height", "margin-bottom", ...inherited] },
      { name: "Trigger", reference: "[data-step=failure]", replica: ".ui-stack-trace-trigger", compareWidth: true, ignore: ["marks", "display", ...inherited] },
      { name: "Icon", reference: "[data-step=failure] > span", replica: ".ui-stack-trace-icon", ignore: allBut("color") },
      { name: "Title", reference: "[data-step=failure] > span:nth-child(3)", replica: ".ui-stack-trace-title", ignore: ["width", "marks"] },
      { name: "Error row", reference: "[data-line=error]", replica: ".ui-stack-trace-error", compareWidth: true, ignore: ["marks", "display", "padding-left", ...gaps, ...inherited] },
      { name: "Dot", reference: "[data-line=error] > span:nth-child(2)::before", replica: ".ui-stack-trace-error::before", compareWidth: true, ignore: ["display", "content", "transition", "marks", ...inherited] },
      { name: "Error", reference: "[data-line=error] > div", replica: ".ui-stack-trace-error", ignore: allBut("color", "font-size", "font-weight", "line-height") },
      { name: "Frame", reference: "[data-line=log]", replica: ".ui-stack-trace-frame", compareWidth: true, ignore: ["marks", "display", "padding-left", ...gaps, ...inherited] },
      { name: "Line", reference: "[data-line=log] > div", replica: ".ui-stack-trace-frame", ignore: allBut("color", "font-size", "font-weight", "line-height") },
    ],
  },
  {
    slug: "image-gallery",
    state: "image",
    reference: { page: "image" },
    replica: { url: "/fixture/image-gallery" },
    parts: [
      { name: "Picture", reference: ".editor [class*=sx-19kjcj4] img", replica: ".ui-image-gallery-item", ignore: allBut("border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius", "box-shadow", "background-color", "border-top-width", "opacity") },
    ],
  },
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
    slug: "pagination",
    state: "next",
    reference: website("/changelog/page/2"),
    replica: specimen("pagination", "Pagination"),
    parts: [{ name: "Button", reference: 'a:has-text("Older updates")', replica: "[aria-label='Page 3']", ignore: ["width", "marks", ...gaps] }],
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
