import { componentGroups } from "./component-groups";
import { getComponents } from "./docs";
import { stylesWith } from "./fidelity";
import { foundationPages } from "./foundation-pages";
import { type NavItem, overview } from "./navigation-items";
import type { StyleId } from "./styles";

export { type NavItem, overview };
export type NavSection = { title: string; items: NavItem[] };

// Every style's pages. An item with `styles` is only in those.
export async function getNavigation(): Promise<NavSection[]> {
  const components = await Promise.all(
    (await getComponents()).map(async ({ slug, title }) => ({
      slug,
      item: { href: `/components/${slug}`, label: title, styles: await stylesWith(slug) },
    })),
  );
  const grouped = new Set(componentGroups.flatMap(({ slugs }) => slugs));
  return [
    { title: "Overview", items: overview },
    {
      title: "Foundations",
      items: Object.entries(foundationPages).map(([slug, { title }]) => ({ href: `/foundations/${slug}`, label: title })),
    },
    ...componentGroups.map(({ title, slugs }) => ({
      title,
      items: components.filter(({ slug }) => slugs.includes(slug)).map(({ item }) => item),
    })),
    { title: "Other", items: components.filter(({ slug }) => !grouped.has(slug)).map(({ item }) => item) },
  ].filter(({ items }) => items.length);
}

export async function getNeighbours(style: StyleId, href: string) {
  const pages = (await getNavigation())
    .flatMap(({ items }) => items)
    .filter(({ styles }) => !styles || styles.includes(style));
  const index = pages.findIndex((page) => page.href === href);
  if (index === -1) return {};
  return { previous: pages[index - 1], next: pages[index + 1] };
}
