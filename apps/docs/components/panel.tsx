import type { ReactNode } from "react";

type PanelHeadProps = { title: string; aside?: ReactNode; note?: ReactNode; children?: ReactNode };

export function PanelHead({ title, aside, note, children }: PanelHeadProps) {
  return (
    <header className="panel-head">
      <div className="panel-title">
        <h1>{title}</h1>
        {aside}
      </div>
      {note && <p>{note}</p>}
      {children}
    </header>
  );
}

export function PanelSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function PanelRows({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="panel-rows">
      {rows.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
