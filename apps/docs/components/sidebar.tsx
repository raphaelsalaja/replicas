import Link from "next/link";
import { getComponents } from "@/lib/docs";
import { NavLink } from "./nav-link";
import { StyleSwitcher } from "./style-switcher";

export async function Sidebar() {
  const components = await getComponents();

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
        <span className="nav-label">Components</span>
        {components.map(({ slug, title }) => (
          <NavLink key={slug} href={`/components/${slug}`}>
            {title}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
