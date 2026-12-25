import { cache } from "react";
import { readPackage, stripComments } from "./files";
import type { StyleId } from "./styles";

// Comments and strings as spaces of the same length, so a brace or comma in one never counts as syntax.
const plain = (css: string) => css.replace(/\/\*[\s\S]*?\*\/|"[^"]*"|'[^']*'/g, (match) => " ".repeat(match.length));

type Part = { lead: string; head: string; body?: string; tail: string };

// The statements and blocks of a piece of CSS, each with the comments above it and any after it on its line.
export function split(css: string): Part[] {
  const text = plain(css);
  const parts: Part[] = [];
  let depth = 0;
  let start = 0;
  let open = 0;
  for (let index = 0; index < text.length; index++) {
    if (text[index] === "{" && depth++ === 0) open = index;
    const closes = text[index] === "}" && --depth === 0;
    if (!closes && !(text[index] === ";" && depth === 0)) continue;
    const from = start + text.slice(start).search(/\S/);
    const tail = css.slice(index + 1).match(/^[ \t]*\/\*[^\n]*?\*\/(?=[ \t]*\n)/)?.[0] ?? "";
    const lead = css.slice(start, from);
    if (closes) parts.push({ lead, head: css.slice(from, open).trimEnd(), body: css.slice(open + 1, index), tail });
    else parts.push({ lead, head: css.slice(from, index + 1), tail });
    index += tail.length;
    start = index + 1;
  }
  return parts;
}

const print = ({ lead, head, body, tail }: Part) => `${lead}${head}${body === undefined ? "" : ` {${body}}`}${tail}`;

function closing(selector: string, open: number) {
  const text = plain(selector);
  let depth = 0;
  for (let index = open; index < text.length; index++) {
    if (text[index] === "(") depth++;
    if (text[index] === ")" && --depth === 0) return index;
  }
  return text.length;
}

export function members(selector: string) {
  const text = plain(selector);
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < text.length; index++) {
    if (text[index] === "(") depth++;
    if (text[index] === ")") depth--;
    if (text[index] !== "," || depth) continue;
    out.push(selector.slice(start, index));
    start = index + 1;
  }
  return [...out, selector.slice(start)];
}

function without(selector: string, pseudo: RegExp): string {
  const match = plain(selector).match(pseudo);
  if (match?.index === undefined) return selector;
  return without(selector.slice(0, match.index) + selector.slice(closing(selector, match.index + match[0].length - 1) + 1), pseudo);
}

const named = (css: string): string[] => plain(css).match(/(?<=\.)ui-[\w-]+/g) ?? [];
const classes = (selector: string) => named(without(selector, /:not\(/));

// `own` are the classes a component renders, `others` the ones only other components do.
type Owner = { own: Set<string>; others: Set<string> };

const isOwn = (selector: string, { own }: Owner) => classes(selector).some((name) => own.has(name));
const isForeign = (selector: string, { others }: Owner) => classes(selector).length > 0 && classes(selector).every((name) => others.has(name));

// In a list that names the component, a member that names only others is their share of the rule.
function pick(list: string[], owner: Owner) {
  return list.some((member) => isOwn(member, owner)) ? list.filter((member) => !isForeign(member, owner)) : list;
}

// The same inside :is(), :where() and :has(). An :is() left with one compound is written without it.
function narrow(selector: string, owner: Owner, from = 0): string {
  const match = plain(selector).slice(from).match(/:(is|where|has)\(/);
  if (match?.index === undefined) return selector;
  const start = from + match.index;
  const open = start + match[0].length - 1;
  const end = closing(selector, open);
  const list = members(selector.slice(open + 1, end));
  const kept = pick(list, owner).map((member) => narrow(member, owner));
  const inner = kept.length === list.length ? kept.join(",") : kept.join(",").trim();
  const bare = match[1] === "is" && kept.length === 1 && list.length > 1 && /^[.[:][^\s>+~]*$/.test(plain(inner));
  const next = bare ? inner : `${match[0]}${inner})`;
  return narrow(selector.slice(0, start) + next + selector.slice(end + 1), owner, start + next.length);
}

// A rule in another component's file is this one's when the first element it names is: `.ui-dialog-popup .ui-button`
// belongs to the dialog, not to the button.
function leads(member: string, owner: Owner, nested: boolean) {
  if (nested && !member.includes("&")) return true;
  for (const compound of without(member, /:(not|has)\(/).split(/[\s>+~]+(?![^(]*\))/)) {
    if (nested && compound.includes("&")) return true;
    const names = classes(compound);
    if (names.length) return names.every((name) => owner.own.has(name));
  }
  return false;
}

const isGlobal = (head: string) => /^@(keyframes|font-face|property)/.test(head);

// What is left of some CSS for one component. `nested` says a rule around it already names the component.
function cut(parts: Part[], owner: Owner, home: boolean, nested = false): Part[] {
  return parts.flatMap((part): Part[] => {
    const { head, body } = part;
    if (body === undefined) return home || nested ? [part] : [];
    if (isGlobal(head)) return home ? [part] : [];
    let selector = head;
    let inside = nested;
    if (!head.startsWith("@")) {
      const kept = pick(members(head), owner)
        .map((member) => narrow(member, owner))
        .filter((member) => (home ? nested || !isForeign(member, owner) : !classes(member).length || leads(member, owner, nested)));
      if (!kept.length) return [];
      selector = kept.join(",").trim();
      inside = nested || kept.some((member) => classes(member).length);
    }
    const rest = cut(split(body), owner, home, inside);
    if (!rest.length) return [];
    const inner = rest.map(print).join("").replace(/^\n+/, "\n");
    return [{ ...part, head: selector, body: `${inner}${body.match(/\s*$/)?.[0]}` }];
  });
}

const sheets = cache(async (style: StyleId) => {
  const index = await readPackage(style, "src", "components", "index.css");
  const slugs = [...index.matchAll(/@import "\.\/([\w-]+)\.css"/g)].map(([, slug]) => slug);
  return Promise.all(
    slugs.map(async (slug) => {
      const css = await readPackage(style, "src", "components", `${slug}.css`);
      return { slug, parts: split(css), names: new Set(named(css)) };
    }),
  );
});

// A toggle group is drawn from toggles, which its file leaves to whoever uses it.
const extra: Record<string, string[]> = { "toggle-group": ["toggle"] };

// The ui-* classes a component renders, its own and those of the components it is built from.
const rendered = cache(async (slug: string): Promise<string[]> => {
  const source = stripComments(await readPackage("ui", "src", `${slug}.tsx`)).replace(/\/\/.*/g, "");
  const names = source.match(/(?<=["'`\s])ui-[\w-]+/g) ?? [];
  const used = [...source.matchAll(/import \{ [A-Z]\w* \} from "\.\/([\w-]+)"/g)].map(([, name]) => name);
  return [...names, ...(await Promise.all([...used, ...(extra[slug] ?? [])].map(rendered))).flat()];
});

// All the CSS of one component in one style: its own file, the rules it shares that live in another component's
// file, and the keyframes they name.
export async function getRecipe(style: StyleId, slug: string) {
  const all = await sheets(style);
  const own = new Set(await rendered(slug));
  const everyone = await Promise.all(all.filter((sheet) => sheet.slug !== "base").map((sheet) => rendered(sheet.slug)));
  const others = new Set(everyone.flat().filter((name) => !own.has(name)));
  const rules = all.flatMap(({ slug: name, names, parts }) => {
    const shares = name !== "base" && [...own].some((found) => names.has(found));
    return shares ? cut(parts, { own, others }, name === slug) : [];
  });
  const words = new Set(plain(rules.map(print).join("\n")).match(/[\w-]+/g));
  const keyframes = all.flatMap(({ slug: name, parts }) =>
    name === slug ? [] : parts.filter(({ head }) => head.startsWith("@keyframes") && words.has(head.split(/\s+/)[1])),
  );
  const out: Part[] = [];
  for (const part of [...keyframes, ...rules]) {
    const last = out.at(-1);
    if (last?.head === part.head && !part.lead.trim()) last.body = `${last.body?.trimEnd()}\n${part.body}`;
    else out.push({ ...part });
  }
  return out.map((part) => print(part).trim()).join("\n\n");
}
