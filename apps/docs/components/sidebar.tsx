import { getNavigation, overview } from "@/lib/navigation";
import { styles } from "@/lib/styles";
import { BookIcon, GridIcon } from "./icons";
import { NavLink, NavSection } from "./nav-link";
import type { SearchGroup } from "./search";
import { SidebarFrame } from "./sidebar-frame";

const overviewIcons: Record<string, React.ReactNode> = { "/": <GridIcon />, "/overview/quick-start": <BookIcon /> };

export async function Sidebar() {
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
      <NavSection title="Foundations" items={foundations} />
      <NavSection title="Components" items={components} />
    </SidebarFrame>
  );
}
