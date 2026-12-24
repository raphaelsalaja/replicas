import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const packages = path.join(root, "packages");
const reference = "linear";

const read = (file) => readFileSync(file, "utf8");
const list = (dir, ext) => (existsSync(dir) ? readdirSync(dir).filter((file) => file.endsWith(ext)) : []);
const matches = (text, regex) => [...text.matchAll(regex)].map((match) => match[1]);

const styles = readdirSync(packages).filter((id) => id !== "ui" && existsSync(path.join(packages, id, "src/tokens.css")));
const slugs = list(path.join(packages, "ui/src"), ".tsx")
  .map((file) => file.slice(0, -4))
  .filter((slug) => slug !== "portal" && slug !== "items");

const props = {
  button: ["variant", "size"],
  input: ["variant", "size"],
  select: ["variant", "size"],
  tabs: ["variant", "size"],
  toggle: ["variant", "size"],
  "toggle-group": ["variant", "size"],
  switch: ["size"],
  avatar: ["size", "shape"],
  progress: ["variant", "size"],
  meter: ["variant", "size"],
  dialog: ["size"],
  badge: ["variant", "size"],
};

const sheets = {
  "toggle-group": ["toggle-group", "toggle"],
  "context-menu": ["context-menu", "menu"],
  "password-field": ["password-field", "input"],
};

const focusable = [
  "accordion",
  "autocomplete",
  "button",
  "checkbox",
  "collapsible",
  "combobox",
  "context-menu",
  "input",
  "menu",
  "menubar",
  "navigation-menu",
  "number-field",
  "otp-field",
  "password-field",
  "radio-group",
  "select",
  "slider",
  "switch",
  "tabs",
  "toggle",
  "toggle-group",
];
// ui-sdk OTP slots are divs over one hidden input, so the focused slot is the one marked data-active.
const focusRule = /:focus(-visible|-within)?\b|\[data-(focus-visible|focused|highlighted|active)\]/;

const runtimeVars = new Set([
  "--accordion-panel-height",
  "--collapsible-panel-height",
  "--anchor-width",
  "--arrow-offset",
  "--anchor-height",
  "--available-width",
  "--available-height",
  "--transform-origin",
  "--side-offset",
  "--popup-width",
  "--popup-height",
  "--positioner-width",
  "--positioner-height",
  "--viewport-width",
  "--viewport-height",
  "--active-tab-width",
  "--active-tab-height",
  "--active-tab-left",
  "--active-tab-right",
  "--active-tab-top",
  "--active-tab-bottom",
  "--nested-dialogs",
  "--nested-drawers",
  "--bleed",
  "--avatar-size",
  "--progress",
]);
const isRuntimeVar = (name) =>
  runtimeVars.has(name) || /^--(toast|drawer|scroll-area|slider|progress|meter|nested)-/.test(name);

function docsTokens() {
  const used = new Set();
  const defined = new Set();
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      // Each specimen file belongs to one style, so it may read that style's own tokens.
      if (entry.name === "node_modules" || entry.name === "specimens" || entry.name.startsWith(".")) continue;
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (/\.(css|tsx?)$/.test(entry.name)) {
        const text = read(file);
        for (const name of matches(text, /var\((--[\w-]+)/g)) used.add(name);
        for (const name of matches(text, /["']?(--[\w-]+)["']?\s*:/g)) defined.add(name);
      }
    }
  };
  walk(path.join(root, "apps/docs"));
  return [...used].filter((name) => !defined.has(name) && !isRuntimeVar(name)).sort();
}

function tokenBlocks(id) {
  const text = read(path.join(packages, id, "src/tokens.css"));
  const darkStart = text.search(/\[data-theme="dark"\]/);
  const light = darkStart === -1 ? text : text.slice(0, darkStart);
  const dark = darkStart === -1 ? "" : text.slice(darkStart);
  return {
    light: new Set(matches(light, /(--[\w-]+)\s*:/g)),
    dark: new Set(matches(dark, /(--[\w-]+)\s*:/g)),
    hasDark: darkStart !== -1,
  };
}

function componentCss(id) {
  const dir = path.join(packages, id, "src/components");
  return Object.fromEntries(list(dir, ".css").map((file) => [file.slice(0, -4), read(path.join(dir, file))]));
}

function allCss(id) {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.name.endsWith(".css")) files.push(read(file));
    }
  };
  walk(path.join(packages, id, "src"));
  return files.join("\n");
}

const references = path.join(root, "fidelity/references");
const resultsFlag = process.argv.indexOf("--results");
const resultsRoot = resultsFlag === -1 ? null : path.resolve(process.argv[resultsFlag + 1]);

function readResults(dir) {
  const out = {};
  if (!dir || !existsSync(dir)) return out;
  for (const style of readdirSync(dir))
    for (const slug of existsSync(path.join(dir, style)) ? readdirSync(path.join(dir, style)) : [])
      for (const file of list(path.join(dir, style, slug), ".json")) {
        out[style] ??= {};
        (out[style][slug] ??= []).push(JSON.parse(read(path.join(dir, style, slug, file))));
      }
  return out;
}

const results = readResults(resultsRoot);

const classesIn = (css) => new Set(matches(css, /\.(ui-[\w-]+)/g));
const required = docsTokens();
const readFidelity = (id) => {
  const file = path.join(packages, id, "fidelity.json");
  return existsSync(file) ? JSON.parse(read(file)) : {};
};
const referenceCss = componentCss(reference);

let errors = 0;
let warnings = 0;

const listed = new Set(styles.flatMap((id) => Object.keys(readFidelity(id))));
for (const slug of slugs)
  if (!listed.has(slug)) {
    console.log(`error  no style has a ${slug}`);
    errors++;
  }

for (const id of styles) {
  const problems = [];
  const notes = [];
  const error = (message) => problems.push(message);
  const warn = (message) => notes.push(message);

  const { light, dark, hasDark } = tokenBlocks(id);
  const css = allCss(id);
  const components = componentCss(id);
  const defined = new Set(matches(css, /(--[\w-]+)\s*:/g));

  for (const name of required) if (!light.has(name)) error(`token ${name} is read by the docs but not defined`);
  if (!hasDark) error("tokens.css has no dark block");
  else if (dark.size === 0) error("dark block defines no tokens");

  const index = read(path.join(packages, id, "src/components/index.css"));
  const imported = new Set(matches(index, /@import\s+["']\.\/([\w-]+)\.css["']/g));
  // Every style has every component. One the real app lacks is listed as a concept.
  const fidelity = readFidelity(id);
  const own = Object.keys(fidelity);
  for (const slug of own) {
    if (!slugs.includes(slug)) error(`fidelity.json lists unknown component "${slug}"`);
    else if (!components[slug]) error(`components/${slug}.css is missing`);
    else if (!imported.has(slug)) error(`components/${slug}.css is not imported from index.css`);
  }

  for (const slug of slugs) if (!own.includes(slug)) error(`${slug} has no entry in fidelity.json`);

  const styled = classesIn(Object.values(components).join("\n"));
  const referenceClasses = classesIn(own.map((slug) => referenceCss[slug] ?? "").join("\n"));
  for (const name of referenceClasses) if (!styled.has(name)) warn(`.${name} is styled by ${reference} but not here`);

  const fallback = new Set(matches(css, /var\((--[\w-]+)\s*,/g));
  const undefinedVars = new Set(
    matches(css, /var\((--[\w-]+)/g).filter((name) => !defined.has(name) && !fallback.has(name) && !isRuntimeVar(name)),
  );
  for (const name of undefinedVars) error(`${name} is used but never defined`);

  for (const name of matches(css, /@keyframes\s+([\w-]+)/g))
    if (!name.startsWith(`${id}-`)) warn(`@keyframes ${name} should start with "${id}-"`);

  const manifestFile = path.join(packages, id, "manifest.json");
  const manifest = existsSync(manifestFile) ? JSON.parse(read(manifestFile)) : {};
  for (const [slug, axes] of Object.entries(manifest)) {
    if (!own.includes(slug)) {
      error(`manifest lists unknown component "${slug}"`);
      continue;
    }
    const sheet = (sheets[slug] ?? [slug]).map((name) => components[name] ?? "").join("\n");
    const ruled = new Set(matches(sheet, /\[data-([\w-]+=["']?[\w-]+)["']?\]/g).map((pair) => pair.replace(/["']/g, "")));
    for (const [prop, values] of Object.entries(axes)) {
      if (prop === "features") continue;
      if (!props[slug]?.includes(prop)) {
        error(`manifest ${slug}.${prop} is not a prop ${slug} accepts`);
        continue;
      }
      const unruled = values.filter((value) => !ruled.has(`${prop}=${value}`));
      if (unruled.length > 1)
        warn(`manifest ${slug}.${prop} has no rules for ${unruled.map((value) => `"${value}"`).join(", ")}; only the default can rely on the base rule`);
    }
  }

  const sharedFocus = list(path.join(packages, id, "src"), ".css").some((file) => /:focus-visible/.test(read(path.join(packages, id, "src", file))));
  if (!sharedFocus) {
    const unfocused = focusable.filter((slug) => {
      const sheet = (sheets[slug] ?? [slug]).map((name) => components[name] ?? "").join("\n");
      return sheet && !focusRule.test(sheet);
    });
    if (unfocused.length) warn(`no keyboard focus rule in: ${unfocused.join(", ")}`);
  }

  const enrolled = existsSync(path.join(root, "fidelity/targets", `${id}.ts`));
  const unverified = [];
  for (const [slug, entry] of Object.entries(fidelity)) {
    const captured = list(path.join(references, id, slug), ".json");
    const outcomes = (results[id]?.[slug] ?? []).map((result) => result.status);
    const passes = outcomes.length > 0 && outcomes.every((status) => status === "pass");
    // The app has nothing to compare a concept with.
    if (entry.source === "concept") {
      if (captured.length) error(`${slug} is a concept but has references in fidelity/references/${id}/${slug}`);
      continue;
    }
    if (entry.source !== "measured") {
      unverified.push(slug);
      if (captured.length && passes) warn(`${slug} has references and passes its diff but is marked ${entry.source}`);
      continue;
    }
    const claim = enrolled ? error : warn;
    if (!captured.length) claim(`${slug} is marked measured but has no reference in fidelity/references/${id}/${slug}`);
    else if (outcomes.includes("differs")) claim(`${slug} is marked measured but its diff differs from the reference`);
  }
  if (unverified.length) warn(`not verified against the real app: ${unverified.join(", ")}`);

  errors += problems.length;
  warnings += notes.length;
  if (problems.length || notes.length) {
    console.log(`\n${id}`);
    for (const message of problems) console.log(`  error  ${message}`);
    for (const message of notes) console.log(`  warn   ${message}`);
  }
}

console.log(`\n${styles.length} styles, ${required.length} docs tokens, ${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
