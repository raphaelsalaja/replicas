import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { packages } from "./files";
import { titleCase } from "./title-case";

const uiSrc = path.join(packages, "ui", "src");
const sdkDocs = path.join(process.cwd(), "node_modules/@ui-sdk/react/docs/components");
// Shared helpers, not components.
const skipped = new Set(["portal.tsx", "items.tsx"]);

export type ComponentDoc = {
  slug: string;
  title: string;
  subtitle: string;
  docs?: string;
};

// What ui-sdk calls a component that has another name here.
const sdkNames: Record<string, string> = {
  "number-field": "number-input",
  "otp-field": "otp-input",
  "password-field": "password-input",
  "preview-card": "hover-card",
  "radio-group": "radio",
};

// Components ui-sdk has no page of its own for.
const subtitles: Record<string, string> = {
  badge: "A small status label for counts, states and categories.",
  "checkbox-group": "Share one value across a set of checkboxes, with a parent that checks them all.",
  "context-menu": "Open a menu of actions at the pointer on right click or long press.",
  fieldset: "Group related fields under one legend.",
  form: "Collect fields, check them together and show what needs fixing.",
  "toggle-group": "Share one value across a set of toggle buttons.",
};

async function fromSdk(slug: string) {
  const file = path.join(sdkDocs, `${slug}.md`);
  const md = await readFile(file, "utf8").catch(() => "");
  if (!md) return undefined;
  const subtitle = md.split("\n").find((line) => line.trim() && !line.startsWith("#") && !line.startsWith("```"))?.trim() ?? "";
  return { subtitle, docs: `https://ui-sdk.dev/docs/components/${slug}` };
}

let components: Promise<ComponentDoc[]> | undefined;

export const getComponents = () => {
  components ??= loadComponents();
  return components;
};

async function loadComponents(): Promise<ComponentDoc[]> {
  const files = (await readdir(uiSrc)).filter((file) => file.endsWith(".tsx") && !skipped.has(file));
  const slugs = files.map((file) => file.slice(0, -4));
  const docs = await Promise.all(
    slugs.map(async (slug) => {
      const sdk = await fromSdk(sdkNames[slug] ?? slug);
      return {
        slug,
        title: titleCase(slug),
        subtitle: sdk?.subtitle ?? subtitles[slug] ?? "",
        docs: sdk?.docs,
      };
    }),
  );
  return docs.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getComponent(slug: string) {
  const listed = (await getComponents()).find((component) => component.slug === slug);
  if (!listed) throw new Error(`Unknown component: ${slug}`);
  return listed;
}

export async function getDemoCode(slug: string) {
  const code = await readFile(path.join(process.cwd(), "demos", `${slug}.tsx`), "utf8");
  return code.replace(/^"use client";\n+/, "").trim();
}
