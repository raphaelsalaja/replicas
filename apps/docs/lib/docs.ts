import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { addedProps, extras, type Part, type Prop } from "./extras";

const dir = path.join(process.cwd(), "node_modules/@base-ui/react/docs/react/components");

export type ComponentDoc = {
  slug: string;
  title: string;
  subtitle: string;
  source: "base-ui" | "replicas";
};

function frontmatter(md: string) {
  return {
    title: md.match(/^title: (.+)$/m)?.[1] ?? "",
    subtitle: md.match(/^subtitle: (.+)$/m)?.[1] ?? "",
  };
}

const read = (slug: string) => readFile(path.join(dir, `${slug}.md`), "utf8");

const isBase = async (slug: string) => (await readdir(dir)).includes(`${slug}.md`);

let components: Promise<ComponentDoc[]> | undefined;

export const getComponents = () => {
  components ??= loadComponents();
  return components;
};

async function loadComponents(): Promise<ComponentDoc[]> {
  const files = (await readdir(dir)).filter((file) => file.endsWith(".md"));
  const base = await Promise.all(
    files.map(async (file) => {
      const slug = file.slice(0, -3);
      return { slug, ...frontmatter(await read(slug)), source: "base-ui" as const };
    }),
  );
  const added = Object.entries(extras).map(([slug, { title, subtitle }]) => ({
    slug,
    title,
    subtitle,
    source: "replicas" as const,
  }));
  return [...base, ...added].sort((a, b) => a.title.localeCompare(b.title));
}

const cell = (value: string) =>
  value
    .trim()
    .replace(/&#xA;/g, " ")
    .replace(/\\\|/g, "|")
    .replace(/^`(.*)`$/, "$1");

function table(block: string): Prop[] {
  return block
    .split("\n")
    .filter((line) => line.startsWith("|"))
    .slice(2)
    .map((line) => {
      const cells = line
        .slice(1, -1)
        .split(/(?<!\\)\|/)
        .map(cell);
      return cells.length === 4
        ? { name: cells[0], type: cells[1], default: cells[2] === "-" ? undefined : cells[2], description: cells[3] }
        : { name: cells[0], type: cells[1], description: cells[2] };
    });
}

const tableAfter = (section: string, heading: string) => {
  const start = section.indexOf(heading);
  if (start === -1) return undefined;
  const rest = section.slice(start + heading.length).replace(/^\s+/, "");
  const end = rest.search(/\n(?!\|)/);
  return table(end === -1 ? rest : rest.slice(0, end));
};

function api(md: string, slug: string): Part[] {
  const reference = md.split(/^## API reference$/m)[1];
  if (!reference) return [];
  return reference
    .split(/^### /m)
    .slice(1)
    .flatMap((section) => {
      const name = section.slice(0, section.indexOf("\n")).trim();
      const props = tableAfter(section, `**${name} Props:**`);
      if (!props) return [];
      const description = section
        .slice(section.indexOf("\n"), section.indexOf("**"))
        .trim()
        .replace(/\s*\n\s*/g, " ");
      const added = addedProps[slug]?.[name] ?? [];
      return [
        {
          name,
          description: description || undefined,
          props: [...added, ...props.filter((prop) => !added.some(({ name }) => name === prop.name))],
          attributes: tableAfter(section, `**${name} Data Attributes:**`),
        },
      ];
    });
}

export type ComponentPageDoc = ComponentDoc & { anatomy?: string; parts: Part[] };

export async function getComponent(slug: string): Promise<ComponentPageDoc> {
  const extra = extras[slug];
  if (extra) return { slug, source: "replicas", ...extra };

  if (!(await isBase(slug))) throw new Error(`Unknown component: ${slug}`);
  const md = await read(slug);
  return {
    slug,
    source: "base-ui",
    ...frontmatter(md),
    anatomy: md.match(/## Anatomy[\s\S]*?```jsx[^\n]*\n([\s\S]*?)```/)?.[1].trim(),
    parts: api(md, slug),
  };
}

export type ExampleDoc = { name: string; title: string; code: string; feature?: string };

const titleCase = (name: string) => name.replace(/(?<=[a-z0-9])(?=[A-Z])/g, " ");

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
      return { name, title: titleCase(name), code: chunk.trim().replace(/^export /, ""), feature: features[name] };
    });
}

export async function getDemoCode(slug: string) {
  const code = await readFile(path.join(process.cwd(), "demos", `${slug}.tsx`), "utf8").catch(() => undefined);
  return code?.replace(/^"use client";\n+/, "").trim();
}
