import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { extras, type Part } from "./extras";
import { hasComponent } from "./fidelity";
import type { StyleId } from "./styles";

const uiSrc = path.join(process.cwd(), "../../packages/ui/src");
const sdkDocs = path.join(process.cwd(), "node_modules/@ui-sdk/react/docs/components");
// Shared helpers, not components.
const skipped = new Set(["portal.tsx", "utils.tsx", "items.tsx", "popup.tsx"]);

export type ComponentDoc = {
  slug: string;
  title: string;
  subtitle: string;
  source: "replicas";
  docs?: string;
};

// Components ui-sdk has no page of its own for.
const subtitles: Record<string, string> = {
  "checkbox-group": "Share one value across a set of checkboxes, with a parent that checks them all.",
  "context-menu": "Open a menu of actions at the pointer on right click or long press.",
  fieldset: "Group related fields under one legend.",
  form: "Collect fields, check them together and show what needs fixing.",
  "number-field": "Enter a number by typing, stepping or dragging its label.",
  "otp-field": "Enter a one-time code, one character to a box.",
  "preview-card": "Show a preview of a link when it is hovered or focused.",
  "radio-group": "Choose one option from a short list.",
  "toggle-group": "Share one value across a set of toggle buttons.",
};

const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

async function fromSdk(slug: string) {
  const file = path.join(sdkDocs, `${slug}.md`);
  const md = await readFile(file, "utf8").catch(() => "");
  if (!md) return undefined;
  const title = md.match(/^# (.+)$/m)?.[1] ?? titleCase(slug);
  const subtitle = md.split("\n").find((line) => line.trim() && !line.startsWith("#") && !line.startsWith("```"))?.trim() ?? "";
  return { title, subtitle, docs: `https://ui-sdk.dev/docs/components/${slug}` };
}

let components: Promise<ComponentDoc[]> | undefined;

export const getComponents = () => {
  components ??= loadComponents();
  return components;
};

export async function getStyleComponents(style: StyleId) {
  const components = await getComponents();
  const has = await Promise.all(components.map(({ slug }) => hasComponent(style, slug)));
  return components.filter((_, index) => has[index]);
}

async function loadComponents(): Promise<ComponentDoc[]> {
  const files = (await readdir(uiSrc)).filter((file) => file.endsWith(".tsx") && !skipped.has(file));
  const slugs = [...new Set([...files.map((file) => file.slice(0, -4)), ...Object.keys(extras)])];
  const docs = await Promise.all(
    slugs.map(async (slug) => {
      const extra = extras[slug];
      if (extra) return { slug, title: extra.title, subtitle: extra.subtitle, source: "replicas" as const };
      const sdk = await fromSdk(slug);
      return {
        slug,
        title: sdk?.title ?? titleCase(slug),
        subtitle: sdk?.subtitle ?? subtitles[slug] ?? "",
        docs: sdk?.docs,
        source: "replicas" as const,
      };
    }),
  );
  return docs.sort((a, b) => a.title.localeCompare(b.title));
}

export type ComponentPageDoc = ComponentDoc & { anatomy?: string; parts: Part[] };

export async function getComponent(slug: string): Promise<ComponentPageDoc> {
  const extra = extras[slug];
  if (extra) return { slug, source: "replicas", ...extra };
  const listed = (await getComponents()).find((component) => component.slug === slug);
  if (!listed) throw new Error(`Unknown component: ${slug}`);
  return { ...listed, parts: [] };
}

export type ExampleDoc = { name: string; title: string; feature?: string };

const spaced = (name: string) => name.replace(/(?<=[a-z0-9])(?=[A-Z])/g, " ");

export async function getExamples(slug: string): Promise<ExampleDoc[]> {
  const source = await readFile(path.join(process.cwd(), "examples", `${slug}.tsx`), "utf8").catch(() => "");
  const features = Object.fromEntries(
    [...(source.match(/^export const features = \{(.*)\};$/m)?.[1] ?? "").matchAll(/(\w+): "([\w-]+)"/g)].map(
      ([, name, feature]) => [name, feature],
    ),
  );
  return source
    .split(/^(?=export function )/m)
    .slice(1)
    .map((chunk) => {
      const name = chunk.match(/^export function (\w+)/)?.[1] ?? "";
      return { name, title: spaced(name), feature: features[name] };
    });
}

export async function getDemoCode(slug: string) {
  const code = await readFile(path.join(process.cwd(), "demos", `${slug}.tsx`), "utf8").catch(() => undefined);
  return code?.replace(/^"use client";\n+/, "").trim();
}
