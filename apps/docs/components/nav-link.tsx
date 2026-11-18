"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isStyleId } from "@/lib/styles";

export function useDocsPath() {
  const pathname = usePathname();
  const [, first, ...rest] = pathname.split("/");
  return isStyleId(first) ? `/${rest.join("/")}` : pathname;
}

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const active = useDocsPath() === href;

  return (
    <Link href={href} className="nav-link" aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}
