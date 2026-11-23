import { componentGroups } from "./component-groups";
import { type ComponentDoc, getComponents } from "./docs";
import { foundationPages } from "./foundation-pages";

export type NavItem = { href: string; label: string };
export type NavSection = { title: string; items: NavItem[] };

export const overview: NavItem[] = [
  { href: "/", label: "Styles" },
  { href: "/overview/quick-start", label: "Quick Start" },
];

const link = ({ slug, title }: ComponentDoc): NavItem => ({ href: `/components/${slug}`, label: title });

export async function getNavigation(): Promise<NavSection[]> {
  const components = await getComponents();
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

export async function getNeighbours(href: string, compare = false) {
  const pages = (await getNavigation())
    .flatMap(({ items }) => items)
    .filter((page) => !compare || page.href.startsWith("/components/"));
  const index = pages.findIndex((page) => page.href === href);
  if (index === -1) return {};
  const at = (page?: NavItem) => page && (compare ? { ...page, href: `${page.href}/compare` } : page);
  return { previous: at(pages[index - 1]), next: at(pages[index + 1]) };
}
