"use client";

import { createParts } from "@ui-sdk/react/primitive";
import Link from "next/link";
import { type ReactNode, useId } from "react";
import { canvas } from "@/lib/canvas";
import { useDemoState } from "./demo-state";
import { MinusIcon, PlusIcon } from "./icons";
import { Preview } from "./preview";
import { useStyle } from "./style-provider";

const Parts = createParts(canvas, {
  surface: "div",
  pane: "div",
  world: "div",
  out: "button",
  in: "button",
  level: "button",
  fit: "button",
});

export function CanvasFrame({ title, children }: { title: string; children: ReactNode }) {
  const { style } = useStyle();
  const { theme } = useDemoState();
  const id = useId();

  return (
    <section className="canvas-frame" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <Preview style={style} theme={theme}>
        {children}
      </Preview>
    </section>
  );
}

type CanvasProps = { slug: string; title: string; panel: ReactNode; children: ReactNode };

export function Canvas({ slug, title, panel, children }: CanvasProps) {
  return (
    <Parts.Root>
      <div className="canvas">
        <Parts.Surface className="canvas-surface" aria-label={`${title} Canvas`}>
          <Parts.Pane className="canvas-pane">
            <Parts.World className="canvas-world">{children}</Parts.World>
          </Parts.Pane>
        </Parts.Surface>

        <aside className="canvas-panel" aria-label="Canvas Settings">
          <div className="canvas-panel-head">
            <h1>{title}</h1>
            <Link href={`/components/${slug}`}>View Page</Link>
          </div>
          {panel}
        </aside>

        <div className="canvas-zoom" role="group" aria-label="Zoom">
          <Parts.Out className="icon-button" aria-label="Zoom Out">
            <MinusIcon />
          </Parts.Out>
          <Parts.Level className="canvas-zoom-button" aria-label="Zoom to 100%">
            {({ zoom }) => `${zoom}%`}
          </Parts.Level>
          <Parts.In className="icon-button" aria-label="Zoom In">
            <PlusIcon />
          </Parts.In>
          <Parts.Fit className="canvas-zoom-button">Fit</Parts.Fit>
        </div>
      </div>
    </Parts.Root>
  );
}
