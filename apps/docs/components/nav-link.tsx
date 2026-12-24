"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import type { NavItem } from "@/lib/navigation";
import { isStyleId } from "@/lib/styles";
import { ComponentIcon, FrameIcon } from "./icons";
import { useStyle } from "./style-provider";

// Built pages have their style in the path and the browser's address does not, so both come out the same here.
export const useCompared = () => useDocsPath().match(/^\/all\/([\w-]+)/)?.[1];

export function useDocsPath() {
  const pathname = usePathname();
  const [, first, ...rest] = pathname.split("/");
  return isStyleId(first) ? `/${rest.join("/")}` : pathname;
}

// Scrolls a list only when the row is out of its view.
export function revealRow(row: HTMLElement | null | undefined) {
  const list = row?.closest<HTMLElement>(".side-list");
  if (!row || !list) return;
  const { top, bottom } = row.getBoundingClientRect();
  const box = list.getBoundingClientRect();
  if (top < box.top || bottom > box.bottom) list.scrollTop += top - box.top - box.height / 2;
}

// Pointing at a layer outlines its frame, wherever it is on the canvas.
const outline = (href: string, on: boolean) =>
  document.querySelector(`.canvas-frame[data-item="${href}"]`)?.toggleAttribute("data-pointed", on);

function Layer({ href, icon, concept, children }: { href: string; icon: ReactNode; concept?: boolean; children: ReactNode }) {
  const path = useDocsPath();
  const active = path === href || (href.startsWith("/all/") && path.startsWith(`${href}/`));
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!active) return;
    const frame = requestAnimationFrame(() => revealRow(ref.current));
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <Link
      ref={ref}
      href={href}
      className="side-row"
      prefetch={false}
      aria-current={active ? "page" : undefined}
      onPointerEnter={() => outline(href, true)}
      onPointerLeave={() => outline(href, false)}
    >
      {icon}
      <span>{children}</span>
      {concept && <span className="concept-tag">Concept</span>}
    </Link>
  );
}

export function Layers({ components, foundations }: { components: NavItem[]; foundations: NavItem[] }) {
  const { style } = useStyle();
  const compared = useCompared();
  const shown = compared ? components.map((item) => ({ ...item, href: item.href.replace("/components/", "/all/"), styles: undefined, concepts: undefined })) : components;
  const layers = (items: NavItem[], icon: ReactNode) =>
    items
      .filter(({ styles }) => !styles || styles.includes(style))
      .map(({ href, label, concepts }) => (
        <li key={href}>
          <Layer href={href} icon={icon} concept={concepts?.includes(style)}>
            {label}
          </Layer>
        </li>
      ));

  return (
    <nav className="side-section canvas-nav" aria-labelledby="layers">
      <h2 id="layers">Layers</h2>
      <div className="side-list">
        <ul aria-label="Components" data-components="">{layers(shown, <ComponentIcon />)}</ul>
        {!compared && <ul aria-label="Foundations">{layers(foundations, <FrameIcon />)}</ul>}
      </div>
    </nav>
  );
}
