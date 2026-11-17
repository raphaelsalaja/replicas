import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const dir = path.join(process.cwd(), "node_modules/@base-ui/react/docs/react/components");

export type ComponentDoc = {
  slug: string;
  title: string;
  subtitle: string;
};

function frontmatter(md: string) {
  return {
    title: md.match(/^title: (.+)$/m)?.[1] ?? "",
    subtitle: md.match(/^subtitle: (.+)$/m)?.[1] ?? "",
  };
}

const read = (slug: string) => readFile(path.join(dir, `${slug}.md`), "utf8");

export async function getComponents(): Promise<ComponentDoc[]> {
  const files = (await readdir(dir)).filter((file) => file.endsWith(".md"));
  const docs = await Promise.all(
    files.map(async (file) => {
      const slug = file.slice(0, -3);
      return { slug, ...frontmatter(await read(slug)) };
    }),
  );
  return docs.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getComponent(slug: string) {
  const md = await read(slug);
  return {
    slug,
    ...frontmatter(md),
    anatomy: md.match(/## Anatomy[\s\S]*?```jsx[^\n]*\n([\s\S]*?)```/)?.[1].trim(),
  };
}
