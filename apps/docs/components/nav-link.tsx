"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import { isStyleId } from "@/lib/styles";

export function useDocsPath() {
  const pathname = usePathname();
  const [, first, ...rest] = pathname.split("/");
  return isStyleId(first) ? `/${rest.join("/")}` : pathname;
}

export function revealCurrent(container: HTMLElement | null) {
  const link = container?.querySelector('[aria-current="page"]');
  if (!container || !link) return;
  const { top, bottom } = link.getBoundingClientRect();
  const box = container.getBoundingClientRect();
  if (top < box.top + 64 || bottom > box.bottom - 64) container.scrollTop += top - box.top - box.height / 2;
}

export function NavLink({ href, match, children }: { href: string; match?: string; children: ReactNode }) {
  const pathname = useDocsPath();
  const active = pathname === href || (match !== undefined && pathname.startsWith(match));
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (active) revealCurrent(ref.current?.closest<HTMLElement>(".sidebar") ?? null);
  }, [active]);

  return (
    <Link ref={ref} href={href} className="nav-link" aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}
