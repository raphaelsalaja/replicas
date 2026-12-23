"use client";

import { createParts } from "@ui-sdk/react/primitive";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useId } from "react";
import { canvas } from "@/lib/canvas";
import { MinusIcon, PlusIcon } from "./icons";
import { useDocsPath } from "./nav-link";

const Parts = createParts(canvas, {
  surface: "div",
  pane: "div",
  world: "div",
  out: "button",
  in: "button",
  level: "button",
  fit: "button",
});

// The address of the page a frame belongs to is also what the canvas knows it by.
export function CanvasFrame({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  const id = useId();
  const current = useDocsPath() === href;

  return (
    <section className="canvas-frame" data-item={href} data-current={current || undefined} aria-labelledby={id}>
      <h2 id={id}>
        <Link href={href} prefetch={false} aria-current={current ? "page" : undefined}>
          {title}
        </Link>
      </h2>
      {children}
    </section>
  );
}

type CanvasProps = { bar: ReactNode; nav: ReactNode; panel: ReactNode; components: ReactNode; foundations: ReactNode };

export function Canvas({ bar, nav, panel, components, foundations }: CanvasProps) {
  const router = useRouter();

  return (
    <Parts.Root current={useDocsPath()} onSelect={(href: string) => router.push(href)}>
      <main className="canvas">
        <div className="canvas-side" data-side="left">
          <div className="canvas-bar">{bar}</div>
          <nav className="canvas-nav" aria-label="Main Navigation">
            {nav}
          </nav>
        </div>
        <aside className="canvas-side" data-side="right" aria-label="Style and Prompt">
          {panel}
        </aside>
        <Parts.Surface className="canvas-surface" aria-label="Canvas">
          <Parts.Pane className="canvas-pane">
            <Parts.World className="canvas-world">
              <div className="canvas-grid" data-grid="">
                {components}
              </div>
              <div className="canvas-foundations">{foundations}</div>
            </Parts.World>
          </Parts.Pane>
        </Parts.Surface>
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
      </main>
    </Parts.Root>
  );
}
