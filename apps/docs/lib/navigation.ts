import { componentGroups } from "./component-groups";
import { type ComponentDoc, getStyleComponents } from "./docs";
import { foundationPages } from "./foundation-pages";
import { type NavItem, overview } from "./navigation-items";
import type { StyleId } from "./styles";

export { type NavItem, overview };
export type NavSection = { title: string; items: NavItem[] };

const link = ({ slug, title }: ComponentDoc): NavItem => ({ href: `/components/${slug}`, label: title });

export async function getNavigation(style: StyleId): Promise<NavSection[]> {
  const components = await getStyleComponents(style);
  const grouped = new Set(componentGroups.flatMap(({ slugs }) => slugs));
  return [
    { title: "Overview", items: overview },
    {
      title: "Foundations",
      items: Object.entries(foundationPages).map(([slug, { title }]) => ({ href: `/foundations/${slug}`, label: title })),
    },
    ...componentGroups.map(({ title, slugs }) => ({
      title,
      items: components.filter(({ slug }) => slugs.includes(slug)).map(link),
    })),
    { title: "Other", items: components.filter(({ slug }) => !grouped.has(slug)).map(link) },
  ].filter(({ items }) => items.length);
}

export async function getNeighbours(style: StyleId, href: string) {
  const pages = (await getNavigation(style)).flatMap(({ items }) => items);
  const index = pages.findIndex((page) => page.href === href);
  if (index === -1) return {};
  return { previous: pages[index - 1], next: pages[index + 1] };
}
