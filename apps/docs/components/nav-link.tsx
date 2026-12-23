"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/navigation-items";
import { isStyleId, styledPath } from "@/lib/styles";
import { ChevronRightIcon } from "./icons";
import { useStyle } from "./style-provider";

export function useDocsPath() {
  const pathname = usePathname();
  const [, first, ...rest] = pathname.split("/");
  return isStyleId(first) ? `/${rest.join("/")}` : pathname;
}

export const isCurrent = (path: string, href: string) => path === href || (href !== "/" && path.startsWith(`${href}/`));

export function revealCurrent(container: HTMLElement | null) {
  const link = container?.querySelector('[aria-current="page"]');
  if (!container || !link) return;
  const { top, bottom } = link.getBoundingClientRect();
  const box = container.getBoundingClientRect();
  if (top < box.top + 64 || bottom > box.bottom - 64) container.scrollTop += top - box.top - box.height / 2;
}

export function NavLink({ href, icon, children }: { href: string; icon?: ReactNode; children: ReactNode }) {
  const { style } = useStyle();
  const active = isCurrent(useDocsPath(), href);
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => revealCurrent(ref.current?.closest<HTMLElement>(".sidebar-scroll") ?? null));
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <Link ref={ref} href={styledPath(style, href)} className="nav-link" aria-current={active ? "page" : undefined}>
      {icon}
      {children}
    </Link>
  );
}

export function NavGroup({ title, items }: { title: string; items: NavItem[] }) {
  const { style } = useStyle();
  const path = useDocsPath();
  const shown = items.filter(({ styles }) => !styles || styles.includes(style));
  const current = shown.some(({ href }) => isCurrent(path, href));
  const [open, setOpen] = useState(current);

  useEffect(() => {
    if (current) setOpen(true);
  }, [current]);

  if (!shown.length) return null;

  return (
    <li className="nav-group">
      <button type="button" className="nav-group-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
        <ChevronRightIcon />
      </button>
      {open && (
        <ul className="nav-sublist">
          {shown.map(({ href, label }) => (
            <li key={href}>
              <NavLink href={href}>{label}</NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
