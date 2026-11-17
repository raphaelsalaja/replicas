"use client";

import { type StaticExample, visibleExamples } from "./examples";
import { useStyle } from "./style-provider";

type Entry = { id: string; title: string; children?: { id: string; title: string }[] };

export function Toc({
  slug,
  examples,
  before,
  after,
}: {
  slug?: string;
  examples?: StaticExample[];
  before: Entry[];
  after?: Entry[];
}) {
  const { style } = useStyle();
  const shown = slug && examples ? visibleExamples(style, slug, examples) : [];
  const entries = [
    ...before,
    ...(shown.length ? [{ id: "examples", title: "Examples", children: shown.map(({ id, title }) => ({ id, title })) }] : []),
    ...(after ?? []),
  ];

  return (
    <aside className="toc" aria-label="On this page">
      <a href="#">(Top)</a>
      {entries.map(({ id, title, children }) => (
        <div key={id} className="toc-group">
          <a href={`#${id}`}>{title}</a>
          {children?.map((child) => (
            <a key={child.id} href={`#${child.id}`} className="toc-child">
              {child.title}
            </a>
          ))}
        </div>
      ))}
    </aside>
  );
}
