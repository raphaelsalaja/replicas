import type { ReactNode } from "react";
import { InfoIcon } from "./icons";

type PageHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  // Sits at the end of the title.
  action?: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
};

export function PageHeader({ title, subtitle, badge, action, note, children }: PageHeaderProps) {
  return (
    <header className="page-header">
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
