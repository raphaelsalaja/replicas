import { componentGroups } from "@/lib/component-groups";
import { getComponents } from "@/lib/docs";
import { foundationPages } from "@/lib/foundation-pages";
import { styles } from "@/lib/styles";
import { NavLink } from "./nav-link";
import type { SearchGroup } from "./search";
import { SidebarFrame } from "./sidebar-frame";
import { StyleSwitcher } from "./style-switcher";

const overview = [
  { href: "/", label: "Styles" },
  { href: "/overview/quick-start", label: "Quick Start" },
  { href: "/compare/button", label: "Compare", match: "/compare/" },
];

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
  const foundations = Object.entries(foundationPages).map(([slug, { title }]) => ({
    href: `/foundations/${slug}`,
    label: title,
  }));

  const search: SearchGroup[] = [
    { value: "Overview", items: overview.map(({ href, label }) => ({ value: href, label })) },
    { value: "Foundations", items: foundations.map(({ href, label }) => ({ value: href, label })) },
    {
      value: "Components",
      items: components.map(({ slug, title }) => ({ value: `/components/${slug}`, label: title })),
    },
    {
      value: "Styles",
      items: Object.entries(styles).map(([id, { name }]) => ({ value: id, label: `Switch to ${name}`, style: true })),
    },
  ];

  return (
    <SidebarFrame search={search}>
      <StyleSwitcher />
      <div className="nav-group">
        <span className="nav-label">Overview</span>
        {overview.map(({ href, label, match }) => (
          <NavLink key={href} href={href} match={match}>
            {label}
          </NavLink>
        ))}
      </div>
      <div className="nav-group">
        <span className="nav-label">Foundations</span>
        {foundations.map(({ href, label }) => (
          <NavLink key={href} href={href}>
            {label}
          </NavLink>
        ))}
      </div>
      {groups.map(({ title, items }) => (
        <div key={title} className="nav-group">
          <span className="nav-label">{title}</span>
          {items.map(({ slug, title: label }) => (
            <NavLink key={slug} href={`/components/${slug}`}>
              {label}
            </NavLink>
          ))}
        </div>
      ))}
    </SidebarFrame>
  );
}
