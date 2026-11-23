"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { isStyleId } from "@/lib/styles";
import { ChevronRightIcon } from "./icons";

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

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const active = isCurrent(useDocsPath(), href);
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (active) revealCurrent(ref.current?.closest<HTMLElement>(".sidebar-scroll") ?? null);
  }, [active]);

  return (
    <Link ref={ref} href={href} className="nav-link" aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

export function NavGroup({ title, hrefs, children }: { title: string; hrefs: string[]; children: ReactNode }) {
  const path = useDocsPath();
  const current = hrefs.some((href) => isCurrent(path, href));
  const [initial] = useState(current);
  const ref = useRef<HTMLDetailsElement>(null);

  useLayoutEffect(() => {
    if (current && ref.current) ref.current.open = true;
  }, [current]);

  return (
    <details ref={ref} className="nav-group" open={initial}>
      <summary className="nav-label">
        <span className="nav-label-text">{title}</span>
        <span className="nav-count">{hrefs.length}</span>
        <ChevronRightIcon />
      </summary>
      <div className="nav-items">{children}</div>
    </details>
  );
}
