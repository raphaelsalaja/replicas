import type { ReactNode } from "react";
import { InfoIcon } from "./icons";

type PageHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  note?: ReactNode;
  crumbs?: string[];
  children?: ReactNode;
};

export function PageHeader({ title, subtitle, note, crumbs, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      {crumbs?.length ? (
        <nav aria-label="Breadcrumbs">
          <ol className="crumbs">
            {crumbs.map((crumb) => (
              <li key={crumb}>{crumb}</li>
            ))}
          </ol>
        </nav>
      ) : null}
      <h1>{title}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {children && <div className="page-actions">{children}</div>}
      {note && (
        <aside className="callout">
          <p className="callout-title">
            <InfoIcon />
            Note
          </p>
          <p>{note}</p>
        </aside>
      )}
    </header>
  );
}
