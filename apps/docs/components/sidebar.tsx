import Link from "next/link";
import { componentGroups } from "@/lib/component-groups";
import { getComponents } from "@/lib/docs";
import { foundationPages } from "@/lib/foundation-pages";
import { NavGroup } from "./nav-group";
import { NavLink } from "./nav-link";
import { StyleSwitcher } from "./style-switcher";

export async function Sidebar() {
  const components = await getComponents();
  const grouped = new Set(componentGroups.flatMap(({ slugs }) => slugs));
  const groups = [
    ...componentGroups.map(({ title, slugs }) => ({
      title,
      items: components.filter(({ slug }) => slugs.includes(slug)),
    })),
    { title: "Other", items: components.filter(({ slug }) => !grouped.has(slug)) },
  ].filter(({ items }) => items.length);

  return (
    <nav className="sidebar" aria-label="Main navigation">
      <Link href="/" className="logo">
        Replicas
      </Link>
      <StyleSwitcher />
      <div className="nav-group">
        <span className="nav-label">Overview</span>
        <NavLink href="/overview/quick-start">Quick Start</NavLink>
      </div>
      <div className="nav-group">
        <span className="nav-label">Foundations</span>
        {Object.entries(foundationPages).map(([slug, { title }]) => (
          <NavLink key={slug} href={`/foundations/${slug}`}>
            {title}
          </NavLink>
        ))}
      </div>
      <div className="nav-groups">
        {groups.map(({ title, items }) => (
          <NavGroup key={title} label={title} hrefs={items.map(({ slug }) => `/components/${slug}`)}>
            {items.map(({ slug, title: label }) => (
              <NavLink key={slug} href={`/components/${slug}`}>
                {label}
              </NavLink>
            ))}
          </NavGroup>
        ))}
      </div>
    </nav>
  );
}
