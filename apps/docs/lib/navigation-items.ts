import type { StyleId } from "./styles";

export type NavItem = { href: string; label: string; styles?: StyleId[] };

export const overview: NavItem[] = [
  { href: "/", label: "Styles" },
  { href: "/canvas", label: "Canvas" },
  { href: "/overview/quick-start", label: "Quick Start" },
];
