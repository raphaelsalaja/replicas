import { getComponents } from "./docs";
import { conceptsOf } from "./fidelity";
import { foundationPages } from "./foundation-pages";
import type { StyleId } from "./styles";

export type NavItem = { href: string; label: string; concepts?: StyleId[] };

const byLabel = (a: NavItem, b: NavItem) => a.label.localeCompare(b.label);

// The same pages in every style. A component is a concept in the styles its `concepts` lists.
export async function getNavigation() {
  const foundations: NavItem[] = Object.entries(foundationPages).map(([slug, { title }]) => ({
    href: `/foundations/${slug}`,
    label: title,
  }));
  const components: NavItem[] = await Promise.all(
    (await getComponents()).map(async ({ slug, title }) => ({
      href: `/components/${slug}`,
      label: title,
      concepts: await conceptsOf(slug),
    })),
  );
  return { foundations: foundations.sort(byLabel), components: components.sort(byLabel) };
}
