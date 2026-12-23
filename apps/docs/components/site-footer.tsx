"use client";

import Link from "next/link";
import { overview } from "@/lib/navigation-items";
import { useStyle } from "./style-provider";
import { ThemeSwitch } from "./style-switcher";

export function SiteFooter() {
  const { style } = useStyle();
  const columns = [
    { title: "Overview", links: overview },
    {
      title: "Agents",
      links: [
        { href: "/llms.txt", label: "llms.txt" },
        { href: `/skills/${style}/SKILL.md`, label: "SKILL.md" },
        { href: "/overview/quick-start#markdown", label: "Markdown" },
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <Link href="/" className="site-footer-mark" aria-label="Replicas" />
      <nav className="site-footer-nav" aria-label="Footer">
        {columns.map(({ title, links }) => (
          <div key={title}>
            <span className="site-footer-heading">{title}</span>
            <ul>
              {links.map(({ href, label }) => (
                <li key={href}>
                  {href.startsWith("/") && !href.includes(".") ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <ThemeSwitch />
    </footer>
  );
}
