import { getComponents } from "./docs";
import { stylesWith } from "./fidelity";
import { foundationPages } from "./foundation-pages";
import { type NavItem, overview } from "./navigation-items";
import type { StyleId } from "./styles";

export { type NavItem, overview };

const byLabel = (a: NavItem, b: NavItem) => a.label.localeCompare(b.label);

// Every style's pages. An item with `styles` is only in those.
export async function getNavigation() {
  const foundations: NavItem[] = Object.entries(foundationPages).map(([slug, { title }]) => ({
    href: `/foundations/${slug}`,
    label: title,
  }));
  const components: NavItem[] = await Promise.all(
    (await getComponents()).map(async ({ slug, title }) => ({
      href: `/components/${slug}`,
      label: title,
      styles: await stylesWith(slug),
    })),
  );
  return { foundations: foundations.sort(byLabel), components: components.sort(byLabel) };
}

export async function getNeighbours(style: StyleId, href: string) {
  const { foundations, components } = await getNavigation();
  const pages = [...overview, ...foundations, ...components].filter(({ styles }) => !styles || styles.includes(style));
  const index = pages.findIndex((page) => page.href === href);
  if (index === -1) return {};
  return { previous: pages[index - 1], next: pages[index + 1] };
}
