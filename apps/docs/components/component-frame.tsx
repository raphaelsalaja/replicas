"use client";

import { drawSheet } from "@/sheets";
import { CanvasFrame } from "./canvas";
import { useDev } from "./inspector";
import { LazyDemo } from "./lazy-demo";
import { Preview } from "./preview";
import { useStyle } from "./style-provider";

type ComponentFrameProps = { slug: string; title: string; subtitle: string };

// Laid out like a component page in a Figma kit: every state in dashed grids, then the component working in both themes.
export function ComponentFrame({ slug, title, subtitle }: ComponentFrameProps) {
  const { style } = useStyle();
  const { dev } = useDev();

  return (
    <CanvasFrame href={`/components/${slug}`} title={title}>
      <Preview style={style}>
        <div className="frame-body" data-body="" inert={dev}>
          <header className="frame-head">
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </header>
          <div className="frame-grids">{drawSheet(style, slug)}</div>
          <div className="frame-demo">
            {["light", "dark"].map((theme) => (
              <div key={theme} className="frame-half" data-style={style} data-theme={theme}>
                <LazyDemo slug={slug} />
              </div>
            ))}
          </div>
        </div>
      </Preview>
    </CanvasFrame>
  );
}
