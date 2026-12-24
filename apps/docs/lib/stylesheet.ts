import { readFile } from "node:fs/promises";
import path from "node:path";
import type { StyleId } from "./styles";

const packages = path.join(process.cwd(), "..", "..", "packages");

async function inline(file: string): Promise<string> {
  let css = await readFile(file, "utf8");
  for (const [statement, target] of css.matchAll(/@import\s+["']([^"']+)["'];/g)) {
    const local = target.startsWith(".") && !target.endsWith("fonts.css");
    const body = local ? await inline(path.resolve(path.dirname(file), target)) : "";
    css = css.replace(statement, () => body);
  }
  return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n{2,}/g, "\n");
}

function blocks(css: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < css.length; index++) {
    if (css[index] === "{") depth++;
    if (css[index] === "}" && --depth === 0) {
      out.push(css.slice(start, index + 1).trim());
      start = index + 1;
    }
  }
  return out;
}

// The theme is set on the root, unless a preview sets its own. :where keeps the rule as specific as it was.
const own = ":where(:not([data-theme]))";
const dark = '[data-theme="dark"]';
const themed = (css: string) =>
  css.replaceAll(`:scope${dark}`, `:is(:scope${dark}, ${dark} :scope${own})`).replaceAll(`&${dark}`, `:is(&${dark}, ${dark} &${own})`);

// data-force="hover" holds a state on, so the canvas can show every state at once. It is as specific as the state itself.
const forced = (css: string) =>
  css
    .replaceAll(":has(:focus-visible)", ':is(:has(:focus-visible), [data-force~="focus-visible"])')
    .replaceAll("[data-highlighted]", ':is([data-highlighted], [data-force~="highlighted"])')
    .replace(/(?<!hover):(hover|active|focus-visible|focus-within|focus)(?![\w-])/g, (state, name) => `:is(${state}, [data-force~="${name}"])`);

// Fixtures nest a style inside itself, so each style stops at the next [data-style] below it.
function scope(style: StyleId, css: string): string {
  const root = `[data-style="${style}"]`;
  const isGlobal = (block: string) => /^@(keyframes|font-face)/.test(block);
  const global = blocks(css).filter(isGlobal);
  const scoped = blocks(css)
    .filter((block) => !isGlobal(block))
    .map((block) => forced(themed(block.replaceAll(root, ":scope"))));
  return `${global.join("\n")}\n@scope (${root}) to ([data-style]) {\n${scoped.join("\n")}\n}\n`;
}

export const stylesheet = async (style: StyleId) =>
  scope(style, await inline(path.join(packages, style, "src", "styles.css")));
