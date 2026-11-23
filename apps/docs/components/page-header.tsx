import Link from "next/link";
import type { ReactNode } from "react";
import { styleIds } from "@/lib/styles";

type PageHeaderProps = { title: ReactNode; subtitle?: ReactNode; note?: ReactNode; children?: ReactNode };

export function PageHeader({ title, subtitle, note, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {children && <div className="page-actions">{children}</div>}
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {note && <p className="page-note">{note}</p>}
    </header>
  );
}

export function ComponentTabs({ slug, current }: { slug: string; current: "overview" | "compare" }) {
  return (
    <nav className="page-tabs" aria-label="Views">
      <Link href={`/components/${slug}`} aria-current={current === "overview" ? "page" : undefined}>
        Overview
      </Link>
      <Link href={`/components/${slug}/compare`} aria-current={current === "compare" ? "page" : undefined}>
        Compare <span className="page-tab-count">{styleIds.length}</span>
      </Link>
    </nav>
  );
}
