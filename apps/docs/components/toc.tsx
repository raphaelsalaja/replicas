"use client";

import { useEffect, useState } from "react";
import type { StyleId } from "@/lib/styles";
import { type ExampleEntry, exampleIndex } from "./examples";
import { useStyle } from "./style-provider";
import { OtherStyles } from "./style-switcher";

type Entry = { id: string; title: string; children?: { id: string; title: string }[] };
type Item = { id: string; title: string; depth: number };

const HEADER = 64;

function useVisible(ids: string[]) {
  const [visible, setVisible] = useState<string[]>([]);
  const key = ids.join(" ");

  useEffect(() => {
    const list = key ? key.split(" ") : [];
    let frame = 0;
    const measure = () => {
      frame = 0;
      const tops = list.map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY);
      const end = document.querySelector(".content")?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY;
      const next = list.filter((_, index) => {
        const top = tops[index];
        const bottom = Math.min(tops.slice(index + 1).find((value) => value > top) ?? end, end);
        return top < window.innerHeight && bottom > HEADER;
      });
      setVisible((current) => (current.join(" ") === next.join(" ") ? current : next));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return visible;
}

export function Toc({
  slug,
  examples,
  before,
  after,
  others,
}: {
  slug?: string;
  examples?: ExampleEntry[];
  before: Entry[];
  after?: Entry[];
  others?: StyleId[];
}) {
  const { style } = useStyle();
  const shown = slug && examples ? exampleIndex(style, slug, examples) : [];
  const entries = [
    ...before,
    ...(shown.length ? [{ id: "examples", title: "Examples", children: shown }] : []),
    ...(after ?? []),
  ];
  const items: Item[] = entries.flatMap(({ id, title, children }) => [
    { id, title, depth: 0 },
    ...(children ?? []).map((child) => ({ ...child, depth: 1 })),
  ]);
  const visible = useVisible(items.map(({ id }) => id));

  return (
    <aside className="toc" aria-label="On This Page">
      {items.length > 0 && (
        <ul className="toc-list">
          {items.map(({ id, title, depth }) => (
            <li key={id} data-depth={depth || undefined} data-visible={visible.includes(id) || undefined}>
              <a href={`#${id}`}>{title}</a>
            </li>
          ))}
        </ul>
      )}
      <OtherStyles ids={others} />
    </aside>
  );
}
