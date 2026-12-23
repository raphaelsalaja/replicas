"use client";

import Link from "next/link";
import { overview } from "@/lib/navigation-items";
import { styledPath } from "@/lib/styles";
import { useStyle } from "./style-provider";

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
      <nav className="site-footer-nav" aria-label="Footer">
        <Link href={styledPath(style, "/")} className="logo" translate="no">
          Replicas
        </Link>
        {columns.map(({ title, links }) => (
          <div key={title} className="site-footer-column">
            <span className="site-footer-heading">{title}</span>
            <ul>
              {links.map(({ href, label }) => (
                <li key={href}>
                  {href.startsWith("/") && !href.includes(".") ? <Link href={styledPath(style, href)}>{label}</Link> : <a href={href}>{label}</a>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <p className="site-footer-note">Interface styles rebuilt from real apps, written for agents.</p>
    </footer>
  );
}
