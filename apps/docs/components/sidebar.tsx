import { getComponents } from "@/lib/docs";
import { getNavigation, overview } from "@/lib/navigation";
import { styles } from "@/lib/styles";
import { NavLink } from "./nav-link";
import type { SearchGroup } from "./search";
import { SidebarFrame } from "./sidebar-frame";

export async function Sidebar() {
  const [sections, components] = await Promise.all([getNavigation(), getComponents()]);
  const foundations = sections.find(({ title }) => title === "Foundations")?.items ?? [];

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
      {sections.map(({ title, items }) => (
        <div key={title} className="nav-section">
          <div className="nav-heading">{title}</div>
          <ul className="nav-list">
            {items.map(({ href, label }) => (
              <li key={href}>
                <NavLink href={href}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </SidebarFrame>
  );
}
