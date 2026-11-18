import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { getComponents } from "./docs";
import { type StyleId, styles } from "./styles";

export type Token = { name: string; light: string; dark: string };
export type TokenGroup = { id: string; tokens: Token[] };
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

const packages = path.join(process.cwd(), "..", "..", "packages");
const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");

const COLOR = /^(#|rgba?\(|hsla?\(|hwb\(|lch\(|oklch\(|lab\(|oklab\(|color\(|color-mix\(|light-dark\(|transparent$|currentcolor$|white$|black$)/i;

function block(css: string, selector: string) {
  const start = css.indexOf(`\n${selector} {`) + 1 || (css.startsWith(`${selector} {`) ? 0 : -1);
  if (start < 0) return new Map<string, string>();
  let depth = 0;
  let body = "";
  for (let i = css.indexOf("{", start); i < css.length; i++) {
    const char = css[i];
    if (char === "{") depth++;
    else if (char === "}") depth--;
    else if (depth === 1) body += char;
    if (depth === 0) break;
  }
  const tokens = new Map<string, string>();
  for (const declaration of body.split(";")) {
    const match = declaration.trim().match(/^(--[\w-]+)\s*:\s*([\s\S]+)$/);
    if (match) tokens.set(match[1], match[2].replace(/\s+/g, " ").trim());
  }
  return tokens;
}

function resolve(value: string, tokens: Map<string, string>, seen = new Set<string>()): string {
  const match = value.match(/^var\((--[\w-]+)(?:\s*,\s*(.+))?\)$/);
  if (!match || seen.has(match[1])) return value;
  seen.add(match[1]);
  const next = tokens.get(match[1]) ?? match[2];
  return next ? resolve(next, tokens, seen) : value;
}

const isColor = (value: string) => COLOR.test(value) && !/\s-?[\d.]+(px|rem)\b/.test(value);
const isLength = (value: string) => /^-?[\d.]+(px|rem|em|%)$|^0$|^calc\(/.test(value);

function group(tokens: Token[]) {
  const byPrefix = (depth: number, list: Token[]) => {
    const groups = new Map<string, Token[]>();
    for (const token of list) {
      const id = token.name.slice(2).split("-").slice(0, depth).join("-");
      groups.set(id, [...(groups.get(id) ?? []), token]);
    }
    return groups;
  };
  return [...byPrefix(1, tokens)].flatMap(([id, list]) => {
    const split = byPrefix(2, list);
    return list.length > 24 && split.size > 1 && list.length / split.size >= 3
      ? [...split].map(([sub, items]) => ({ id: sub, tokens: items }))
      : [{ id, tokens: list }];
  });
}

export async function getTokens(style: StyleId) {
  const css = stripComments(await readFile(path.join(packages, style, "src", "tokens.css"), "utf8"));
  const light = block(css, `[data-style="${style}"]`);
  const dark = block(css, `[data-style="${style}"][data-theme="dark"]`);
  const all = new Map([...light, ...dark]);
  const tokens: Token[] = [...new Set([...light.keys(), ...dark.keys()])].map((name) => ({
    name,
    light: light.get(name) ?? dark.get(name) ?? "",
    dark: dark.get(name) ?? light.get(name) ?? "",
  }));
  const resolved = (token: Token): Token => ({
    name: token.name,
    light: resolve(token.light, new Map([...dark, ...light])),
    dark: resolve(token.dark, all),
  });
  const expand = (text: string): string => {
    const next = text.replace(/var\((--[\w-]+)(?:\s*,\s*([^()]*))?\)/g, (match, name, fallback) => all.get(name) ?? fallback ?? match);
    return next === text ? text : expand(next);
  };
  return { tokens, resolved, expand, value: (token: Token) => resolve(token.light, all) };
}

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

async function motion(style: StyleId, tokens: Token[], value: (token: Token) => string, resolved: (token: Token) => Token): Promise<Motion> {
  const dir = path.join(packages, style, "src", "components");
  const files = (await readdir(dir).catch(() => [])).filter((file) => file.endsWith(".css") && file !== "index.css");
  const sheets = await Promise.all(
    files.map(async (file) => ({ slug: file.slice(0, -4), css: stripComments(await readFile(path.join(dir, file), "utf8")) })),
  );
  const titles = new Map((await getComponents()).map(({ slug, title }) => [slug, title]));

  const keyframes: Keyframes[] = [];
  const components: MotionUsage[] = [];
  for (const { slug, css } of sheets) {
    const declarations = new Set<string>();
    for (const [, property, raw] of css.matchAll(/(?:^|[;{\s])([a-z-]+)\s*:\s*([^;{}]+)(?=[;}])/g)) {
      const declared = raw.replace(/\s+/g, " ").trim();
      if (MOTION_PROPERTY.test(property) && !/^(none|0s?|initial|unset)$/.test(declared)) declarations.add(`${property}: ${declared}`);
    }
    for (const match of css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)) {
      const name = match[1];
      const animation = [...declarations]
        .find((declaration) => declaration.startsWith("animation:") && new RegExp(`\\b${name}\\b`).test(declaration))
        ?.replace(/^animation: /, "");
      keyframes.push({ name, slug, css: `@keyframes ${name} ${balanced(css, match.index + match[0].length - 1)}`, animation });
    }
    if (declarations.size) components.push({ slug, title: titles.get(slug) ?? slug, declarations: [...declarations] });
  }

  return {
    easings: tokens.filter((token) => EASING.test(value(token))).map(resolved),
    durations: tokens
      .filter((token) => DURATION.test(value(token)) && !/delay/.test(token.name))
      .map(resolved)
      .sort((a, b) => ms(a.light) - ms(b.light)),
    keyframes,
    components: components.sort((a, b) => a.title.localeCompare(b.title)),
  };
}

async function load(style: StyleId): Promise<Foundation> {
  const { tokens, value, resolved } = await getTokens(style);
  const named = (pattern: RegExp) => tokens.filter((token) => pattern.test(token.name));

  const shadows = named(/shadow|elevation/).filter((token) => /\d(px|rem)\b/.test(value(token)));
  const radius = named(/radius|rounded/).filter((token) => isLength(value(token)));
  const families = named(/font(-family)?-(regular|sans|serif|mono|monospace|display|heading|body|code|text|ui)|^--font-family|^--font$/).filter(
    (token) => /[,"']|ui-|system|sans|serif|mono/i.test(value(token)),
  );
  const sizes = named(/font-size|^--text-(\d?xs|sm|base|md|lg|\d?xl|micro|mini|small|regular|large|title)/).filter((token) =>
    isLength(value(token)),
  );
  const weights = named(/font-weight/).filter((token) => /^\d+$|^(normal|bold|medium)$/.test(value(token)));
  const lineHeights = named(/line-height|leading/).filter((token) => isLength(value(token)) || /^[\d.]+$/.test(value(token)));
  const tracking = named(/letter-spacing|tracking/).filter((token) => isLength(value(token)));

  const typographic = new Set([...families, ...sizes, ...weights, ...lineHeights, ...tracking, ...shadows].map((token) => token.name));
  const colors = tokens.filter((token) => !typographic.has(token.name) && isColor(value(token)));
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
    motion: await motion(style, tokens, value, resolved),
  };
}

export async function getFoundations() {
  const ids = Object.keys(styles) as StyleId[];
  const entries = await Promise.all(ids.map(async (id) => [id, await load(id)] as const));
  return Object.fromEntries(entries) as Record<StyleId, Foundation>;
}
