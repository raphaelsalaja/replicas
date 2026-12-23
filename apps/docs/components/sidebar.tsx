import { getNavigation, overview } from "@/lib/navigation";
import { styles } from "@/lib/styles";
import { BookIcon, GridIcon } from "./icons";
import { NavGroup, NavLink } from "./nav-link";
import type { SearchGroup } from "./search";
import { SidebarFrame } from "./sidebar-frame";

const overviewIcons: Record<string, React.ReactNode> = { "/": <GridIcon />, "/overview/quick-start": <BookIcon /> };

export async function Sidebar() {
  const sections = await getNavigation();
  const foundations = sections.find(({ title }) => title === "Foundations")?.items ?? [];
  const components = sections.flatMap(({ items }) => items.filter(({ styles }) => styles));

  const search: SearchGroup[] = [
    { value: "Overview", items: overview.map(({ href, label }) => ({ value: href, label })) },
    { value: "Foundations", items: foundations.map(({ href, label }) => ({ value: href, label })) },
    {
      value: "Components",
      items: components
        .map(({ href, label, styles }) => ({ value: href, label, styles }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    },
    {
      value: "Styles",
      items: Object.entries(styles).map(([id, { name }]) => ({ value: id, label: `Switch to ${name}`, style: true })),
    },
  ];

  return (
    <SidebarFrame
      search={search}
      primary={
        <ul className="nav-list nav-primary">
          {overview.map(({ href, label }) => (
            <li key={href}>
              <NavLink href={href} icon={overviewIcons[href]}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      }
    >
      <ul className="nav-list nav-groups">
        {sections
          .filter(({ title }) => title !== "Overview")
          .map(({ title, items }) => (
            <NavGroup key={title} title={title} items={items} />
          ))}
      </ul>
    </SidebarFrame>
  );
}
