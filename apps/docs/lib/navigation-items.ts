export type NavItem = { href: string; label: string };

/** The component the home page opens on. */
export const homeComponent = "button";

export const overview: NavItem[] = [
  { href: "/", label: "Components" },
  { href: "/apps", label: "Apps" },
  { href: "/overview/quick-start", label: "Quick Start" },
];
