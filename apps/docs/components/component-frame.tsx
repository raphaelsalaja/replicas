"use client";

import type { ReactNode } from "react";
import type { ExampleDoc } from "@/lib/docs";
import { axes, axisTitle } from "@/lib/manifests";
import { samples } from "@/lib/samples";
import { titleCase } from "@/lib/title-case";
import { ButtonSheet } from "./button-sheet";
import { CanvasFrame } from "./canvas";
import { useDev } from "./inspector";
import { LazyDemo, LazyExample } from "./lazy-demo";
import { Preview } from "./preview";
import { useStyle } from "./style-provider";

type Row = { title: string; node: ReactNode };

const ROWS = 8;

// Long lists run into further columns, so no frame gets much taller than the rest.
function Block({ title, rows, named }: { title: string; rows: Row[]; named?: boolean }) {
  const columns = Array.from({ length: Math.ceil(rows.length / ROWS) }, (_, index) => rows.slice(index * ROWS, (index + 1) * ROWS));

  return (
    <div className="frame-block">
      <h3>{title}</h3>
      <div className="frame-columns">
        {columns.map((column) => (
          <table key={column[0].title} className="sheet" data-compact="">
            <tbody>
              {column.map((row) => (
                <tr key={row.title}>
                  {!named && <th scope="row">{row.title}</th>}
                  <td>{row.node}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </div>
  );
}

type ComponentFrameProps = { slug: string; title: string; examples: ExampleDoc[] };

export function ComponentFrame({ slug, title, examples }: ComponentFrameProps) {
  const { style } = useStyle();
  const sample = samples[slug];
  const { dev } = useDev();

  return (
    <CanvasFrame href={`/components/${slug}`} title={title}>
      <Preview style={style}>
        <div className="frame-body" data-body="" inert={dev}>
          {slug === "button" ? (
            <ButtonSheet />
          ) : (
            <>
              <div className="frame-demo">
                <LazyDemo slug={slug} />
              </div>
              {sample &&
                axes(style, slug).map(({ prop, values }) => (
                  <Block
                    key={prop}
                    title={axisTitle(prop)}
                    named={sample.named}
                    rows={values.map((value) => ({ title: titleCase(value), node: sample.render({ [prop]: value }) }))}
                  />
                ))}
              {examples.length > 0 && (
                <Block
                  title="Examples"
                  rows={examples.map((example) => ({
                    title: example.title,
                    node: <LazyExample slug={slug} name={example.name} />,
                  }))}
                />
              )}
            </>
          )}
        </div>
      </Preview>
    </CanvasFrame>
  );
}
