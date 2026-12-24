import { getComponents } from "./docs";
import { conceptsOf, stylesWith } from "./fidelity";
import { foundationPages } from "./foundation-pages";
import type { StyleId } from "./styles";

export type NavItem = { href: string; label: string; styles?: StyleId[]; concepts?: StyleId[] };

const byLabel = (a: NavItem, b: NavItem) => a.label.localeCompare(b.label);

// Every style's pages. An item with `styles` is only in those, and is a concept in `concepts`.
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
      concepts: await conceptsOf(slug),
    })),
  );
  return { foundations: foundations.sort(byLabel), components: components.sort(byLabel) };
}
