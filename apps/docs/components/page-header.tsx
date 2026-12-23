import type { ReactNode } from "react";
import { InfoIcon } from "./icons";

type PageHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  // Sits at the end of the title.
  action?: ReactNode;
  note?: ReactNode;
  crumbs?: string[];
  children?: ReactNode;
};

export function PageHeader({ title, subtitle, badge, action, note, crumbs, children }: PageHeaderProps) {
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
      <div className="page-title">
        <h1>{title}</h1>
        {badge && <span className="badge">{badge}</span>}
        {action && <div className="page-title-action">{action}</div>}
      </div>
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
