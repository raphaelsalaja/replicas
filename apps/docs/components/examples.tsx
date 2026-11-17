"use client";

import type { ComponentType } from "react";
import { examples as modules } from "@/examples";
import { axes, axisTitle, hasFeature } from "@/lib/manifests";
import { samples } from "@/lib/samples";
import type { StyleId } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { useStyle } from "./style-provider";

export type StaticExample = { name: string; title: string; code: string };

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function visibleExamples(style: StyleId, slug: string, examples: StaticExample[]) {
  const exampleModule = modules[slug];
  const sample = samples[slug];
  const variantSections = sample
    ? axes(style, slug).map(({ prop, values }) => ({
        id: anchor(axisTitle(prop)),
        title: axisTitle(prop),
        stack: sample.stack,
        render: () => values.map((value) => <span key={value}>{sample.render({ [prop]: value })}</span>),
        code: values.map((value) => sample.code({ [prop]: value })).join("\n"),
      }))
    : [];
  const staticSections = examples.flatMap(({ name, title, code }) => {
    const feature = exampleModule?.features?.[name];
    const Component = exampleModule?.[name] as ComponentType | undefined;
    if (!Component || (feature && !hasFeature(style, slug, feature))) return [];
    return [{ id: anchor(title), title, stack: false, render: () => <Component />, code }];
  });
  return [...variantSections, ...staticSections];
}

export function Examples({ slug, examples }: { slug: string; examples: StaticExample[] }) {
  const { style } = useStyle();
  const sections = visibleExamples(style, slug, examples);
  if (sections.length === 0) return null;

  return (
    <>
      <h2 id="examples">Examples</h2>
      {sections.map(({ id, title, stack, render, code }) => (
        <section key={id} className="example-section">
          <h3 id={id}>{title}</h3>
          <div className="example">
            <div className="demo-stage" data-stack={stack || undefined}>
              {render()}
            </div>
            <CodeBlock code={code} className="example-code" />
          </div>
        </section>
      ))}
    </>
  );
}
