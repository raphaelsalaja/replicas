import Link from "next/link";

const views = [
  { view: "component", href: "/", label: "By component" },
  { view: "app", href: "/apps", label: "By app" },
];

export function ViewSwitch({ view }: { view: "component" | "app" }) {
  return (
    <nav className="view-switch" aria-label="Browse">
      {views.map((item) => (
        <Link key={item.view} href={item.href} className="docs-button" aria-current={item.view === view ? "page" : undefined}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
