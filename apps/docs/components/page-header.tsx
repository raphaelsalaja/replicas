import type { ReactNode } from "react";

type PageHeaderProps = { title: ReactNode; subtitle?: ReactNode; note?: ReactNode; children?: ReactNode };

export function PageHeader({ title, subtitle, note, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {note && <p className="page-note">{note}</p>}
      {children && <div className="page-actions">{children}</div>}
    </header>
  );
}
