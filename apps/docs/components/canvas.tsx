"use client";

import { createParts } from "@ui-sdk/react/primitive";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useId, useState } from "react";
import { canvas } from "@/lib/canvas";
import { styleIds } from "@/lib/styles";
import { ToolbarActions } from "./agent-actions";
import { ComponentIcon, FitIcon, FrameIcon, MinusIcon, PlusIcon } from "./icons";
import { InspectorProvider, InspectOutlines, ModeSwitch } from "./inspector";
import { useDocsPath } from "./nav-link";
import { Rail } from "./rail";
import type { SearchGroup } from "./search";
import { ThemeSwitch } from "./style-switcher";

const Parts = createParts(canvas, {
  surface: "div",
  pane: "div",
  world: "div",
  label: "h2",
  overlay: "div",
  out: "button",
  in: "button",
  level: "button",
  fit: "button",
});

// The address of the page a frame belongs to is also what the canvas knows it by.
export function CanvasFrame({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  const id = useId();
  const current = useDocsPath() === href;
  const component = href.startsWith("/components/");

  return (
    <section
      className="canvas-frame"
      data-item={href}
      data-component={component || undefined}
      data-current={current || undefined}
      aria-labelledby={id}
    >
      <Parts.Label id={id}>
        <Link href={href} prefetch={false} aria-current={current ? "page" : undefined}>
          {component ? <ComponentIcon /> : <FrameIcon />}
          {title}
        </Link>
      </Parts.Label>
      {children}
    </section>
  );
}

export function ZoomLevel() {
  return (
    <Parts.Level className="zoom-level" aria-label="Zoom to 100%" title="Zoom to 100%">
      {({ zoom }) => `${zoom}%`}
    </Parts.Level>
  );
}

// Switching style replaces the page, so this is kept for the next one.
let hidden = false;

type CanvasProps = {
  search: SearchGroup[];
  nav: ReactNode;
  panel: ReactNode;
  components: ReactNode;
  foundations: ReactNode;
};

export function Canvas({ search, nav, panel, components, foundations }: CanvasProps) {
  const router = useRouter();
  const path = useDocsPath();
  const [open, setOpen] = useState(!hidden);

  return (
    <InspectorProvider>
      {({ pick, hover }, dev) => (
        <Parts.Root current={path} onSelect={(href: string) => router.push(href)} inspecting={dev} onInspect={pick}>
          <main className="canvas" data-collapsed={!open || undefined} data-dev={dev || undefined}>
            <div className="canvas-side" data-side="left">
              <Rail
                search={search}
                open={open}
                onOpenChange={(value) => {
                  hidden = !value;
                  setOpen(value);
                }}
              />
              <div className="outline">
                <div className="outline-head">
                  <p translate="no">Replicas</p>
                  <p>{styleIds.length} Styles</p>
                </div>
                {nav}
              </div>
            </div>
            <aside className="canvas-side" data-side="right" aria-label="Details">
              {panel}
            </aside>
            <Parts.Surface
              className="canvas-surface"
              aria-label="Canvas"
              onPointerMove={dev ? hover : undefined}
              onPointerLeave={dev ? () => hover() : undefined}
            >
              <Parts.Pane className="canvas-pane">
                <Parts.World className="canvas-world">
                  <div className="canvas-grid" data-grid="">
                    {components}
                  </div>
                  <div className="canvas-foundations">{foundations}</div>
                  <Parts.Overlay>
                    <InspectOutlines />
                  </Parts.Overlay>
                </Parts.World>
              </Parts.Pane>
            </Parts.Surface>
            <div className="toolbar">
              <div className="toolbar-zoom" role="group" aria-label="Zoom">
                <Parts.Fit className="tool" aria-label="Zoom to Fit" title="Zoom to Fit">
                  <FitIcon />
                </Parts.Fit>
                <Parts.Out className="tool" aria-label="Zoom Out" title="Zoom Out">
                  <MinusIcon />
                </Parts.Out>
                <Parts.In className="tool" aria-label="Zoom In" title="Zoom In">
                  <PlusIcon />
                </Parts.In>
              </div>
              <ModeSwitch />
              <ThemeSwitch />
              <ToolbarActions />
            </div>
          </main>
        </Parts.Root>
      )}
    </InspectorProvider>
  );
}
