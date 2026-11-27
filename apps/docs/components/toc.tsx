"use client";

import { type ExampleEntry, exampleIndex } from "./examples";
import { useStyle } from "./style-provider";

type Entry = { id: string; title: string; children?: { id: string; title: string }[] };

export function Toc({
  slug,
  examples,
  before,
  after,
}: {
  slug?: string;
  examples?: ExampleEntry[];
  before: Entry[];
  after?: Entry[];
}) {
  const { style } = useStyle();
  const shown = slug && examples ? exampleIndex(style, slug, examples) : [];
  const entries = [
    ...before,
    ...(shown.length ? [{ id: "examples", title: "Examples", children: shown }] : []),
    ...(after ?? []),
  ];

  return (
    <aside className="toc" aria-label="On This Page">
      <a href="#top" onClick={(event) => (event.preventDefault(), window.scrollTo({ top: 0 }))}>
        (Top)
      </a>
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
