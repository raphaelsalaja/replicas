import { getComponentGroups } from "@/lib/navigation";
import { foundationPages } from "@/lib/foundation-pages";
import { type StyleId, styles } from "@/lib/styles";
import { ComponentLink, NavLink } from "./nav-link";
import type { SearchGroup } from "./search";
import { SidebarFrame } from "./sidebar-frame";

const foundations = Object.entries(foundationPages).map(([slug, { title }]) => ({ href: `/foundations/${slug}`, title }));

export async function Sidebar({ style }: { style: StyleId }) {
  const groups = await getComponentGroups();
  const components = groups.flatMap(({ items }) => items);

  const search: SearchGroup[] = [
    {
      value: "Components",
      items: components.map(({ slug, title, ids }) => ({ kind: "component", value: slug, label: title, ids })),
    },
    { value: "Apps", items: Object.entries(styles).map(([id, { name }]) => ({ kind: "app", value: id as StyleId, label: name })) },
    { value: "Foundations", items: foundations.map(({ href, title }) => ({ kind: "page", value: href, label: title })) },
    { value: "Overview", items: [{ kind: "page", value: "/overview/quick-start", label: "Quick Start" }] },
  ];

  return (
    <SidebarFrame search={search}>
      <ul className="nav-list">
        <li>
          <NavLink href="/overview/quick-start">Quick Start</NavLink>
        </li>
      </ul>
      {groups.map(({ title, items }) => (
        <section key={title} className="nav-group">
          <h2 className="nav-heading">{title}</h2>
          <ul className="nav-list">
            {items.map(({ slug, title, ids }) => (
              <li key={slug}>
                <ComponentLink slug={slug} title={title} count={ids.length} available={ids.includes(style)} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="nav-group">
        <h2 className="nav-heading">Foundations</h2>
        <ul className="nav-list">
          {foundations.map(({ href, title }) => (
            <li key={href}>
              <NavLink href={href}>{title}</NavLink>
            </li>
          ))}
        </ul>
      </section>
    </SidebarFrame>
  );
}
