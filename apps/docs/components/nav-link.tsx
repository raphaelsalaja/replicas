"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef } from "react";
import type { NavItem } from "@/lib/navigation-items";
import { isStyleId } from "@/lib/styles";
import { useStyle } from "./style-provider";

// Built pages have their style in the path and the browser's address does not, so both come out the same here.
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
  const active = isCurrent(useDocsPath(), href);
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => revealCurrent(ref.current?.closest<HTMLElement>(".sidebar-scroll") ?? null));
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <Link ref={ref} href={href} className="nav-link" aria-current={active ? "page" : undefined}>
      {icon}
      {children}
    </Link>
  );
}

export function NavSection({ title, items }: { title: string; items: NavItem[] }) {
  const { style } = useStyle();
  const id = useId();

  return (
    <div className="nav-section">
      <div id={id} className="nav-heading">
        {title}
      </div>
      <ul className="nav-list" aria-labelledby={id}>
        {items
          .filter(({ styles }) => !styles || styles.includes(style))
          .map(({ href, label }) => (
            <li key={href}>
              <NavLink href={href}>{label}</NavLink>
            </li>
          ))}
      </ul>
    </div>
  );
}
