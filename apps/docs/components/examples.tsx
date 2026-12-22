"use client";

import type { ReactNode } from "react";
import { anchor, axes, axisTitle } from "@/lib/manifests";
import { samples } from "@/lib/samples";
import type { StyleId } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { Preview } from "./preview";
import { useStyle } from "./style-provider";

export type ExampleEntry = { id: string; title: string };
export type StaticExample = ExampleEntry & { code: string; node: ReactNode };

function sampleSections(style: StyleId, slug: string) {
  const sample = samples[slug];
  if (!sample) return [];
  return axes(style, slug).map(({ prop, values }) => ({
    id: anchor(axisTitle(prop)),
    title: axisTitle(prop),
    stack: sample.stack,
    node: values.map((value) => <span key={value}>{sample.render({ [prop]: value })}</span>),
    code: values.map((value) => sample.code({ [prop]: value })).join("\n"),
  }));
}

export const exampleIndex = (style: StyleId, slug: string, statics: ExampleEntry[]): ExampleEntry[] => [
  ...sampleSections(style, slug).map(({ id, title }) => ({ id, title })),
  ...statics,
];

export function Examples({ slug, statics, code: showCode = true }: { slug: string; statics: StaticExample[]; code?: boolean }) {
  const { style } = useStyle();
  const sections = [...sampleSections(style, slug), ...statics.map((example) => ({ ...example, stack: false }))];
  if (sections.length === 0) return null;

  return (
    <>
      <h2 id="examples">Examples</h2>
      {sections.map(({ id, title, stack, node, code }) => (
        <section key={id} className="example-section">
          <h3 id={id}>{title}</h3>
          <div className="example">
            <Preview style={style} stack={stack}>
              {node}
            </Preview>
            {showCode ? <CodeBlock code={code} className="example-code" fold /> : null}
          </div>
        </section>
      ))}
    </>
  );
}
