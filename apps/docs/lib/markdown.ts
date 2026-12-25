import { getBrand } from "./brand";
import { getComponent, getComponents, getDemoCode } from "./docs";
import { conceptsOf, describeFidelity, getAllFidelity, getFidelity } from "./fidelity";
import { conceptNote } from "./concept";
import { readPackage } from "./files";
import { type FoundationSlug, foundationPages } from "./foundation-pages";
import { getFoundation, getTokens, type Token } from "./foundations";
import { axes } from "./manifests";
import { getRecipe } from "./recipe";
import { host, type StyleId, styleIds, styles } from "./styles";

const fence = (lang: string, code: string) => `\`\`\`${lang}\n${code.trim()}\n\`\`\``;

export const skillName = (style: StyleId) => `${style}-style`;
export const markdownUrl = (origin: string, page: string, style?: StyleId) =>
  `${origin}${page}.md${style ? `?style=${style}` : ""}`;

function tokenTable(tokens: Token[]) {
  if (!tokens.length) return "None.";
  return [
    "| Token | Light | Dark |",
    "| --- | --- | --- |",
    ...tokens.map(({ name, light, dark }) => `| \`${name}\` | \`${light}\` | \`${dark}\` |`),
  ].join("\n");
}

const exact = "Keep every value exact. Map the tokens onto the project's own theme variables instead of hard-coding them.";
const intro = (style: StyleId) => `Measured from the running ${styles[style].name} app (${host(styles[style].url)}). ${exact}`;

export async function componentMarkdown(style: StyleId, slug: string, origin: string) {
  const [{ title, subtitle }, css, structure, demo, tokens, fidelity] = await Promise.all([
    getComponent(slug),
    getRecipe(style, slug),
    readPackage("ui", "src", `${slug}.tsx`),
    getDemoCode(slug),
    getTokens(style),
    getFidelity(style, slug),
  ]);
  const { name } = styles[style];
  const used = new Set(css.match(/var\(--[\w-]+/g)?.map((match) => match.slice(4)));
  const variants = axes(style, slug);
  const behaviour = `Use the project's own component library for behaviour. Its behaviour comes from [ui-sdk](https://ui-sdk.dev/docs).`;

  return [
    `# ${name} ${title}`,
    subtitle,
    fidelity.source === "concept"
      ? `Build a ${title} in this project in ${name}'s style. ${conceptNote(style, title)} Its tokens are measured from the app, its layout isn't. ${exact} ${behaviour}`
      : `Build a ${title} in this project that looks and behaves like ${name}'s. ${intro(style)} ${behaviour}`,
    `Fidelity: ${describeFidelity(fidelity)}`,
    variants.length && ["## Variants", variants.map(({ prop, values }) => `- \`${prop}\`: ${values.map((value) => `\`${value}\``).join(", ")}`).join("\n")].join("\n\n"),
    ["## Tokens", tokenTable(tokens.filter((token) => used.has(token.name)))].join("\n\n"),
    [
      "## CSS",
      `Scoped under \`[data-style="${style}"]\`; dark rules sit under \`[data-theme="dark"]\`. The \`ui-*\` classes and data attributes match the structure below.`,
      fence("css", css),
    ].join("\n\n"),
    ["## Structure", "How Replicas assembles it on ui-sdk.", fence("tsx", structure)].join("\n\n"),
    ["## Example", fence("tsx", demo)].join("\n\n"),
    `## Foundations\n\nThe rest of the ${name} style, as a skill: ${origin}/skills/${style}/SKILL.md`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export async function foundationMarkdown(style: StyleId, slug: FoundationSlug) {
  const { name } = styles[style];
  const { title, subtitle } = foundationPages[slug];
  const foundation = await getFoundation(style);
  let body: string[];

  switch (slug) {
    case "brand": {
      const brand = await getBrand(style);
      body = [
        brand.naming && `## Naming\n\n${brand.naming}`,
        brand.wordmark && `## Wordmark\n\n${fence("svg", brand.wordmark.svg)}`,
        brand.icon && `## Icon\n\n${fence("svg", brand.icon.svg)}`,
        `## Colors\n\n${["| Name | Hex |", "| --- | --- |", ...brand.colors.map((color) => `| ${color.name} | \`${color.hex}\` |`)].join("\n")}`,
        brand.typeface && `## Typeface\n\n${brand.typeface}`,
        `## Source\n\n${brand.source}`,
      ].filter((part): part is string => Boolean(part));
      break;
    }
    case "colors":
      body = foundation.colors.map(
        (group, index) =>
          `${foundation.colors[index - 1]?.section === group.section ? "" : `## ${group.section}\n\n`}### ${group.title}\n\n${tokenTable(group.tokens)}`,
      );
      break;
    case "typography": {
      const { families, sizes, weights, lineHeights, tracking } = foundation.typography;
      body = (
        [
          ["Families", families],
          ["Sizes", sizes],
          ["Weights", weights],
          ["Line Heights", lineHeights],
          ["Tracking", tracking],
        ] as const
      )
        .filter(([, tokens]) => tokens.length)
        .map(([heading, tokens]) => `## ${heading}\n\n${tokenTable(tokens)}`);
      break;
    }
    case "radius":
      body = [`## Radii\n\n${tokenTable(foundation.radius)}`];
      break;
    case "shadows":
      body = [`## Elevations\n\n${tokenTable(foundation.shadows)}`];
      break;
    case "motion": {
      const { easings, durations, keyframes, components } = foundation.motion;
      body = [
        `## Easing\n\n${tokenTable(easings)}`,
        `## Durations\n\n${tokenTable(durations)}`,
        keyframes.length > 0 && `## Keyframes\n\n${fence("css", keyframes.map(({ css }) => css).join("\n\n"))}`,
        components.length > 0 &&
          `## Components\n\n${components
            .map(({ title, declarations }) => `### ${title}\n\n${declarations.map((declaration) => `- \`${declaration}\``).join("\n")}`)
            .join("\n\n")}`,
      ].filter((part): part is string => Boolean(part));
      break;
    }
  }

  return [`# ${name} ${title}`, subtitle, intro(style), ...body].join("\n\n");
}

export async function skillMarkdown(style: StyleId, origin: string) {
  const { name, url } = styles[style];
  const [tokens, brand, components, fidelity] = await Promise.all([
    readPackage(style, "src", "tokens.css"),
    getBrand(style),
    getComponents(),
    getAllFidelity(style),
  ]);

  return [
    [
      "---",
      `name: ${skillName(style)}`,
      `description: Build interfaces that look like ${name} (${host(url)}), using its measured colors, type, radius, shadows, motion and component recipes. Use when asked to match ${name}'s design or to make UI look like ${name}.`,
      "---",
    ].join("\n"),
    `# ${name} style`,
    intro(style),
    [
      "## How to use",
      [
        "1. Add the tokens below to the project's theme, light and dark.",
        "2. Before building a component, fetch its recipe from the list at the end and follow its CSS exactly.",
        "3. Use the project's own component library for behaviour. Its behaviour comes from ui-sdk.",
        `4. For the full brand, color, type, radius, shadow and motion tables, fetch ${markdownUrl(origin, "/foundations/brand", style)} and the other foundations pages listed in ${origin}/llms.txt.`,
      ].join("\n"),
    ].join("\n\n"),
    [
      "## Brand",
      brand.naming,
      brand.colors.map((color) => `- ${color.name}: \`${color.hex}\``).join("\n"),
      brand.typeface && `Brand typeface: ${brand.typeface}.`,
    ]
      .filter(Boolean)
      .join("\n\n"),
    ["## Tokens", fence("css", tokens)].join("\n\n"),
    [
      "## Components",
      components
        .map(({ slug, title }) => `- [${title}](${markdownUrl(origin, `/components/${slug}`, style)})${fidelity[slug].source === "concept" ? ` (concept, not in ${name})` : ""}`)
        .join("\n"),
    ].join("\n\n"),
  ].join("\n\n");
}

export async function quickStartMarkdown(origin: string) {
  return [
    "# Replicas",
    "Interface styles rebuilt from real apps and written for agents. Each style is measured from the running app: tokens, type, radius, shadows and the CSS of every component. A component its app lacks is a concept, designed in that style and marked as one. Nothing to install. Hand your agent the parts it needs.",
    "## Prompts",
    `Every component page has a prompt with that component's tokens, CSS and structure for the chosen style. Its Markdown lives at the same path with \`.md\` and a \`style\` parameter, for example ${markdownUrl(origin, "/components/menu", "linear")}.`,
    "## Skills",
    [
      "Each style is also a skill that teaches an agent the whole look:",
      styleIds.map((style) => `- [${styles[style].name}](${origin}/skills/${style}/SKILL.md)`).join("\n"),
    ].join("\n\n"),
    "## Index",
    `${origin}/llms.txt lists every page in Markdown.`,
  ].join("\n\n");
}

export async function llmsTxt(origin: string) {
  const components = await getComponents();
  const concepts = await Promise.all(components.map(({ slug }) => conceptsOf(slug)));
  return [
    "# Replicas",
    "> Interface styles rebuilt from real apps, written for agents. Every page below is Markdown. Add `?style=<id>` to foundations and component pages to pick a style. A component its app lacks is a concept: designed in that style, not copied from the app.",
    `Styles: ${styleIds.map((style) => `\`${style}\` (${styles[style].name})`).join(", ")}.`,
    ["## Skills", styleIds.map((style) => `- [${styles[style].name}](${origin}/skills/${style}/SKILL.md): the whole ${styles[style].name} style as a skill`).join("\n")].join("\n\n"),
    ["## Overview", `- [Quick Start](${markdownUrl(origin, "/overview/quick-start")})`].join("\n\n"),
    [
      "## Foundations",
      Object.entries(foundationPages)
        .map(([slug, { title, subtitle }]) => `- [${title}](${markdownUrl(origin, `/foundations/${slug}`)}): ${subtitle}`)
        .join("\n"),
    ].join("\n\n"),
    [
      "## Components",
      components
        .map(({ slug, title, subtitle }, index) => {
          const only = concepts[index].length ? ` A concept in ${concepts[index].join(", ")}.` : "";
          return `- [${title}](${markdownUrl(origin, `/components/${slug}`)}): ${subtitle}${only}`;
        })
        .join("\n"),
    ].join("\n\n"),
  ].join("\n\n");
}
