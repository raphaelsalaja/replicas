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
