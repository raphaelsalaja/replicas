"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import { homeComponent } from "@/lib/navigation-items";
import { isStyleId } from "@/lib/styles";

export function useDocsPath() {
  const pathname = usePathname();
  const [, first, ...rest] = pathname.split("/");
  return isStyleId(first) ? `/${rest.join("/")}` : pathname;
}

/** Whether a page shows one app. The rest show every app at once. */
export const isAppPage = (path: string) => /^\/(components|foundations)\//.test(path);

/** A component's page: in the current app while browsing one that has it, otherwise in every app. */
export const componentHref = (path: string, slug: string, available: boolean) =>
  `${isAppPage(path) && available ? "/components" : "/all"}/${slug}`;

const componentAt = (path: string) => (path === "/" ? homeComponent : path.match(/^\/(?:all|components)\/([^/]+)/)?.[1]);

export function revealCurrent(container: HTMLElement | null) {
  const link = container?.querySelector('[aria-current="page"]');
  if (!container || !link) return;
  const { top, bottom } = link.getBoundingClientRect();
  const box = container.getBoundingClientRect();
  if (top < box.top + 64 || bottom > box.bottom - 64) container.scrollTop += top - box.top - box.height / 2;
}

function SidebarLink({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => revealCurrent(ref.current?.closest<HTMLElement>(".sidebar-scroll") ?? null));
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <Link ref={ref} href={href} className="nav-link" aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SidebarLink href={href} active={useDocsPath() === href}>
      {children}
    </SidebarLink>
  );
}

type ComponentLinkProps = { slug: string; title: string; count: number; available: boolean };

export function ComponentLink({ slug, title, count, available }: ComponentLinkProps) {
  const path = useDocsPath();
  return (
    <SidebarLink href={componentHref(path, slug, available)} active={componentAt(path) === slug}>
      {title}
      <span className="nav-count" title={`In ${count} ${count === 1 ? "app" : "apps"}`}>
        {count}
      </span>
    </SidebarLink>
  );
}
