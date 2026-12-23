import { getNavigation, overview } from "@/lib/navigation";
import { styles } from "@/lib/styles";
import { NavSection } from "./nav-link";
import type { SearchGroup } from "./search";
import { SiteHeader } from "./site-header";

export async function Header() {
  const { foundations, components } = await getNavigation();

  const search: SearchGroup[] = [
    { value: "Overview", items: overview.map(({ href, label }) => ({ value: href, label })) },
    { value: "Foundations", items: foundations.map(({ href, label }) => ({ value: href, label })) },
    {
      value: "Components",
      items: components.map(({ href, label, styles }) => ({ value: href, label, styles })),
    },
    {
      value: "Styles",
      items: Object.entries(styles).map(([id, { name }]) => ({ value: id, label: `Switch to ${name}`, style: true })),
    },
  ];

  return (
    <SiteHeader search={search}>
      <NavSection title="Overview" items={overview} />
      <NavSection title="Foundations" items={foundations} />
      <NavSection title="Components" items={components} />
    </SiteHeader>
  );
}

export async function Sidebar() {
  const { foundations, components } = await getNavigation();

  return (
    <aside className="sidebar">
      <nav className="sidebar-scroll" aria-label="Main Navigation">
        <NavSection title="Foundations" items={foundations} />
        <NavSection title="Components" items={components} />
      </nav>
    </aside>
  );
}
