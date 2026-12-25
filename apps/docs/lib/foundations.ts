import { readdir } from "node:fs/promises";
import path from "node:path";
import { getComponents } from "./docs";
import { packages, readPackage, stripComments } from "./files";
import { once } from "./once";
import { getRecipe, members, split } from "./recipe";
import type { StyleId } from "./styles";

export type Token = { name: string; light: string; dark: string };
export type ColorSection = "Palette" | "Roles" | "Components";
export type TokenGroup = { id: string; title: string; section: ColorSection; tokens: Token[] };
export type Typography = { families: Token[]; sizes: Token[]; weights: Token[]; lineHeights: Token[]; tracking: Token[] };
export type Keyframes = { name: string; slug: string; css: string; animation?: string };
export type MotionUsage = { slug: string; title: string; declarations: string[] };
export type Motion = { easings: Token[]; durations: Token[]; keyframes: Keyframes[]; components: MotionUsage[] };
export type Foundation = {
  brand: Token[];
  colors: TokenGroup[];
  radius: Token[];
  shadows: Token[];
  typography: Typography;
  motion: Motion;
};

const COLOR = /^(#|rgba?\(|hsla?\(|hwb\(|lch\(|oklch\(|lab\(|oklab\(|color\(|color-mix\(|light-dark\(|transparent$|currentcolor$|white$|black$)/i;

// A file can open the same selector more than once, and later values win as they do in the browser.
function block(css: string, selector: string) {
  const tokens = new Map<string, string>();
  const open = `\n${selector} {`;
  const text = `\n${css}`;
  for (let start = text.indexOf(open); start >= 0; start = text.indexOf(open, start + open.length)) {
    let depth = 0;
    let body = "";
    for (let i = start + open.length - 1; i < text.length; i++) {
      const char = text[i];
      if (char === "{") depth++;
      else if (char === "}") depth--;
      else if (depth === 1) body += char;
      if (depth === 0) break;
    }
    for (const declaration of body.split(";")) {
      const match = declaration.trim().match(/^(--[\w-]+)\s*:\s*([\s\S]+)$/);
      if (match) tokens.set(match[1], match[2].replace(/\s+/g, " ").trim());
    }
  }
  return tokens;
}

// Follows every reference, also those inside a function, so a value still means the same on its own.
function resolve(value: string, tokens: Map<string, string>, seen: string[] = []): string {
  return value.replace(/var\((--[\w-]+)(?:\s*,\s*((?:[^()]|\([^()]*\))*))?\)/g, (match, name, fallback) => {
    const next = seen.includes(name) ? undefined : (tokens.get(name) ?? fallback);
    return next ? resolve(next, tokens, [...seen, name]) : match;
  });
}

const isColor = (value: string) => COLOR.test(value) && !/\s-?[\d.]+(px|rem)\b/.test(value);
// Two lengths or more beside a colour, in either order. A border has one length, and spacing has no colour.
const isShadow = (value: string) => {
  const words = value.replace(/\((?:[^()]|\([^()]*\))*\)/g, "").split(",")[0].split(" ");
  return /\d(px|rem|em)\b/.test(value) && words.filter((word) => /^-?[\d.]+(px|rem|em)?$/.test(word)).length > 1 && words.some((word) => /^(#|(?!inset$)[a-z])/i.test(word));
};
const isLength = (value: string) => /^-?[\d.]+(px|rem|em|%)$|^0$|^calc\(/.test(value);

const VENDOR = /^(ds|color|cursor|clerk|mint|kumo|p|lens|grok|ca?)-/;
// Notion cuts every word in a name to three letters.
const SHORT: Record<string, string> = { bac: "background", tex: "text", bor: "border", ico: "icon", sha: "shadow", foc: "focus", blu: "blue", gre: "green", yel: "yellow", swi: "switch", toa: "toast", bet: "beta" };
const STEP = /^(.+?)-(a?)(\d+)$/;
const ROLES: Record<string, string> = {
  bg: "Background",
  background: "Background",
  base: "Background",
  text: "Text",
  fg: "Text",
  foreground: "Text",
  on: "Text",
  border: "Border",
  stroke: "Border",
  surface: "Surface",
  accent: "Accent",
  primary: "Accent",
  secondary: "Accent",
  brand: "Accent",
  link: "Accent",
  muted: "Fill",
  fill: "Fill",
  control: "Fill",
  neutral: "Fill",
  soft: "Fill",
  danger: "Status",
  destructive: "Status",
  error: "Status",
  success: "Status",
  warning: "Status",
  info: "Status",
  positive: "Status",
  negative: "Status",
  status: "Status",
  warn: "Status",
  icon: "Icon",
  shadow: "Shadow",
  hover: "States",
  disabled: "States",
  container: "Surface",
  elevated: "Surface",
  sunken: "Surface",
  inverted: "Background",
  transparent: "Fill",
  component: "Fill",
  overlay: "Overlay and Focus",
  focus: "Overlay and Focus",
  ring: "Overlay and Focus",
  selection: "Overlay and Focus",
  selected: "Overlay and Focus",
};
const HUES = new Set(
  "red orange amber yellow lime green teal cyan sky blue indigo violet purple magenta pink rose tomato gray grey black white".split(" "),
);
const SECTIONS: ColorSection[] = ["Palette", "Roles", "Components"];

const titleCase = (id: string) =>
  id
    .split("-")
    .map((word) => word === "a" ? "Alpha" : word[0].toUpperCase() + word.slice(1))
    .join(" ");

function classify(name: string): { section: ColorSection; title: string } {
  let bare = name.slice(2);
  while (VENDOR.test(bare)) bare = bare.replace(VENDOR, "");
  const step = bare.match(STEP);
  if (step && /^[a-z]+(-alpha)?$/.test(step[1]) && !ROLES[step[1]]) return { section: "Palette", title: titleCase(step[2] ? `${step[1]}-a` : step[1]) };
  const first = bare.split(/-|(?=[A-Z])/)[0];
  const head = SHORT[first] ?? first;
  if (HUES.has(head)) return { section: "Palette", title: titleCase(head) };
  if (ROLES[head]) return { section: "Roles", title: ROLES[head] };
  return { section: "Components", title: titleCase(head) };
}

function group(tokens: Token[]): TokenGroup[] {
  const groups = new Map<string, TokenGroup>();
  for (const token of tokens) {
    const { section, title } = classify(token.name);
    const id = `${section}-${title}`.toLowerCase().replace(/\W+/g, "-");
    const entry = groups.get(id) ?? { id, title, section, tokens: [] };
    entry.tokens.push(token);
    groups.set(id, entry);
  }
  const list = [...groups.values()];
  const loose = list.filter((entry) => entry.section === "Components" && entry.tokens.length === 1);
  const merged = loose.length > 1 ? [{ id: "components-other", title: "Other", section: "Components" as const, tokens: loose.flatMap((entry) => entry.tokens) }] : loose;
  return [...list.filter((entry) => !loose.includes(entry)), ...merged].sort(
    (a, b) => SECTIONS.indexOf(a.section) - SECTIONS.indexOf(b.section),
  );
}

// Each value as it resolves in its theme.
export const getTokens = once(async (style: StyleId): Promise<Token[]> => {
  const css = stripComments(await readPackage(style, "src", "tokens.css"));
  const light = block(css, `[data-style="${style}"]`);
  const dark = block(css, `[data-style="${style}"][data-theme="dark"]`);
  const all = new Map([...light, ...dark]);
  const lit = new Map([...dark, ...light]);
  return [...all].map(([name, value]) => ({ name, light: resolve(lit.get(name) ?? value, lit), dark: resolve(value, all) }));
});

const EASING = /^(cubic-bezier|linear|steps)\(|^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)$/;
const DURATION = /^[\d.]+m?s$/;
const MOTION_PROPERTY = /^(transition|animation)(-(property|duration|timing-function|delay|name|iteration-count|direction|fill-mode))?$/;

const ms = (value: string) => Number.parseFloat(value) * (value.endsWith("ms") ? 1 : 1000);

function balanced(css: string, open: number) {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return css.slice(open, i + 1);
  }
  return css.slice(open);
}

const AT_RULE = /^@(media|supports|container|layer)\b/;

// The `animation` that plays each set of keyframes. A rule that only swaps `animation-name` keeps the rest from the rule it refines.
function animations(css: string) {
  const rules: { selector: string; property: string; value: string }[] = [];
  const walk = (body: string, selector: string) => {
    for (const { head, body: inner } of split(body)) {
      if (inner === undefined) {
        const match = head.match(/^(animation|animation-name)\s*:\s*([\s\S]+?);?$/);
        if (match) rules.push({ selector, property: match[1], value: match[2].replace(/\s+/g, " ") });
      } else if (AT_RULE.test(head)) walk(inner, selector);
      else if (!head.startsWith("@")) walk(inner, head.includes("&") ? head.replaceAll("&", selector) : `${selector} ${head}`.trim());
    }
  };
  walk(css, "");

  const played = new Map<string, string>();
  const full = rules.filter(({ property }) => property === "animation");
  const nameIn = (value: string) => value.split(" ").find((word) => /^[a-z]\w*(-\w+)+$/.test(word) && !/^(ease|step|alternate)-/.test(word));
  for (const value of full.flatMap((rule) => members(rule.value).map((part) => part.trim()))) {
    const name = nameIn(value);
    if (name && !played.has(name)) played.set(name, value);
  }
  for (const { selector, property, value: name } of rules) {
    if (property !== "animation-name" || played.has(name)) continue;
    const refined = full
      .filter((rule) => selector.startsWith(rule.selector) && /^($|[:[.])/.test(selector.slice(rule.selector.length)))
      .sort((a, b) => b.selector.length - a.selector.length)[0];
    const replaced = refined && nameIn(refined.value);
    if (replaced) played.set(name, refined.value.replace(replaced, name));
  }
  return played;
}

async function motion(style: StyleId, tokens: Token[]): Promise<Motion> {
  const dir = path.join(packages, style, "src", "components");
  const files = (await readdir(dir)).filter((file) => file.endsWith(".css") && file !== "index.css");
  const sheets = await Promise.all(
    files.map(async (file) => {
      const slug = file.slice(0, -4);
      const css = stripComments(await readPackage(style, "src", "components", file));
      // base.css is no component, so what it says is all there is to it.
      return { slug, css, recipe: slug === "base" ? css : stripComments(await getRecipe(style, slug)) };
    }),
  );
  const titles = new Map((await getComponents()).map(({ slug, title }) => [slug, title]));

  const played = sheets.map(({ css }) => animations(css));

  const keyframes: Keyframes[] = [];
  const components: MotionUsage[] = [];
  for (const [index, { slug, css, recipe }] of sheets.entries()) {
    const declarations = new Set<string>();
    for (const [, property, raw] of recipe.matchAll(/(?:^|[;{\s])([a-z-]+)\s*:\s*([^;{}]+)(?=[;}])/g)) {
      const declared = raw.replace(/\s+/g, " ").trim();
      if (MOTION_PROPERTY.test(property) && !/^(none|0s?|initial|unset)$/.test(declared)) declarations.add(`${property}: ${declared}`);
    }
    for (const match of css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)) {
      const name = match[1];
      const animation = [played[index], ...played].find((map) => map.has(name))?.get(name);
      keyframes.push({ name, slug, css: `@keyframes ${name} ${balanced(css, match.index + match[0].length - 1)}`, animation });
    }
    if (declarations.size) components.push({ slug, title: titles.get(slug) ?? slug, declarations: [...declarations] });
  }

  return {
    easings: tokens.filter((token) => EASING.test(token.light)),
    durations: tokens
      .filter((token) => DURATION.test(token.light) && !/delay/.test(token.name))
      .sort((a, b) => ms(a.light) - ms(b.light)),
    keyframes,
    components: components.sort((a, b) => a.title.localeCompare(b.title)),
  };
}

async function load(style: StyleId): Promise<Foundation> {
  const tokens = await getTokens(style);
  const named = (pattern: RegExp) => tokens.filter((token) => pattern.test(token.name));

  const shadows = tokens.filter((token) => isShadow(token.light) || isShadow(token.dark));
  const radius = named(/radius|rounded/).filter((token) => isLength(token.light));
  const families = named(/font(-family)?-(regular|sans|serif|mono|monospace|display|heading|body|code|text|ui)|^--font-family|^--font$/).filter(
    (token) => /[,"']|ui-|system|sans|serif|mono/i.test(token.light),
  );
  const sizes = named(/font-size|^--text-(\d?xs|sm|base|md|lg|\d?xl|micro|mini|small|regular|large|title)/).filter(
    (token) => isLength(token.light) && !/line-height|letter-spacing/.test(token.name),
  );
  const weights = named(/font-weight/).filter((token) => /^\d+$|^(normal|bold|medium)$/.test(token.light));
  const lineHeights = named(/line-height|leading/).filter((token) => isLength(token.light) || /^[\d.]+$/.test(token.light));
  const tracking = named(/letter-spacing|tracking/).filter((token) => isLength(token.light));

  const typographic = new Set([...families, ...sizes, ...weights, ...lineHeights, ...tracking, ...shadows].map((token) => token.name));
  const colors = tokens.filter((token) => !typographic.has(token.name) && isColor(token.light));
  const core = ["--bg-primary", "--text-primary", "--accent"].flatMap((name) => colors.filter((token) => token.name === name));
  const brand = colors
    .filter((token) => /brand|accent|primary/.test(token.name) && !/hover|active|pressed|disabled|focus|text|border|-bg-|soft|subtle/.test(token.name))
    .filter((token) => !core.includes(token))
    .slice(0, 5);

  return {
    brand: [...core, ...brand],
    colors: group(colors),
    radius,
    shadows,
    typography: { families, sizes, weights, lineHeights, tracking },
    motion: await motion(style, tokens),
  };
}

export const getFoundation = once(load);
