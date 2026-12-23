"use client";

import { type ReactNode, useState } from "react";
import type { StyleId } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { Preview } from "./preview";

type ExampleProps = {
  id: string;
  style: StyleId;
  title?: string;
  note?: string;
  stack?: boolean;
  code?: string;
  children: ReactNode;
};

/** A live preview whose code takes its place when asked for. */
export function Example({ id, style, title, note, stack, code, children }: ExampleProps) {
  const [open, setOpen] = useState(false);
  const toggle = code && (
    <button type="button" className="code-toggle" aria-expanded={open} aria-controls={title ? `${id}-frame` : id} onClick={() => setOpen(!open)}>
      {open ? "Hide code" : "Show code"}
    </button>
  );

  return (
    <section className="example-card">
      {title && (
        <div className="example-bar">
          <h3 id={id}>{title}</h3>
          {toggle}
        </div>
      )}
      <div className="example" id={title ? `${id}-frame` : id}>
        <div className="example-preview" hidden={open}>
          <Preview style={style} stack={stack}>
            {children}
          </Preview>
        </div>
        {open && code && <CodeBlock code={code} />}
      </div>
      {!title && (
        <div className="example-bar">
          {note && <p>{note}</p>}
          {toggle}
        </div>
      )}
    </section>
  );
}
