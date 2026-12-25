"use client";

import { createParts } from "@ui-sdk/react/primitive";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useId, useSyncExternalStore } from "react";
import { canvas } from "@/lib/canvas";
import { firstFrameScript, OVERVIEW } from "@/lib/first-frame";
import type { NavItem } from "@/lib/navigation";
import { styleIds } from "@/lib/styles";
import { getVersion, pickVersion } from "@/lib/version";
import { ToolbarActions } from "./agent-actions";
import { ComparedFrames, ComponentFrame, type ComponentFrameProps } from "./component-frame";
import { ComponentIcon, FitIcon, FrameIcon, MinusIcon, PlusIcon } from "./icons";
import { InspectorProvider, InspectOutlines, ModeSwitch } from "./inspector";
import { useCompared, useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";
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
type CanvasFrameProps = { href: string; title: string; icon?: ReactNode; concept?: boolean; children: ReactNode };

const never = () => () => {};

/**
 * Whether to draw a frame. The canvas stays hidden until the browser has laid it out, so a page's HTML holds only the
 * frame it is about, or every component when it is about none.
 */
export function useDrawn(href: string) {
  const path = useDocsPath();
  // One answer, and not a "loaded" beside it: a frame that is already drawn would see that change and draw itself again.
  return useSyncExternalStore(never, () => true, () => path === href || (path === "/" && !href.startsWith("/foundations/")));
}

// Only in the page's HTML. By the time the browser draws a page itself, the canvas is there to place its frames.
function FirstFrame() {
  const served = useSyncExternalStore(never, () => false, () => true);
  return served && <script dangerouslySetInnerHTML={{ __html: firstFrameScript }} />;
}

export function CanvasFrame({ href, title, icon, concept, children }: CanvasFrameProps) {
  const id = useId();
  const current = useDocsPath() === href;
  const component = !href.startsWith("/foundations/");

  return (
    <section
      className="canvas-frame"
      data-item={href}
      data-component={component || undefined}
      data-current={current || undefined}
      aria-labelledby={id}
    >
      <Parts.Label value={href} id={id}>
        <Link href={href} prefetch={false} aria-current={current ? "page" : undefined}>
          {icon ?? (component ? <ComponentIcon /> : <FrameIcon />)}
          {title}
          {concept && <span className="concept-tag">Concept</span>}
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

type CanvasProps = {
  search: ReactNode;
  nav: ReactNode;
  panel: ReactNode;
  components: ComponentFrameProps[];
  catalog: NavItem[];
  foundations?: ReactNode;
};

export function Canvas({ search, nav, panel, components, catalog, foundations }: CanvasProps) {
  const router = useRouter();
  const path = useDocsPath();
  const compared = useCompared();
  const { style } = useStyle();
  const { concepts = [] } = catalog.find(({ href }) => href === `/components/${compared}`) ?? {};

  // Another frame was opened, so a version picked in the last one is let go.
  useEffect(() => {
    if (getVersion()?.item !== path) pickVersion();
  }, [path]);

  return (
    <InspectorProvider>
      {({ pick, hover }, dev) => (
        <Parts.Root style={compared ? undefined : style} current={path} onSelect={(href: string) => router.push(href)} inspecting={dev} onInspect={dev ? pick : () => pickVersion()} overview={compared ? 0.3 : OVERVIEW}>
          <main className="canvas" data-dev={dev || undefined}>
            <div className="canvas-side" data-side="left">
              <div className="outline-head">
                <p translate="no">Replicas</p>
                <p>{styleIds.length} Styles</p>
              </div>
              {nav}
            </div>
            <aside className="canvas-side" data-side="right" aria-label="Details">
              {panel}
            </aside>
            <Parts.Surface
              key={compared ?? "app"}
              className="canvas-surface"
              aria-label="Canvas"
              onPointerMove={dev ? hover : undefined}
              onPointerLeave={dev ? () => hover() : undefined}
            >
              <Parts.Pane className="canvas-pane">
                <Parts.World className="canvas-world">
                  <div className="canvas-grid" data-grid="">
                    {compared ? (
                      <ComparedFrames slug={compared} concepts={concepts} />
                    ) : (
                      components.map((component) => <ComponentFrame key={component.slug} {...component} />)
                    )}
                  </div>
                  {!compared && <div className="canvas-foundations" data-below="">{foundations}</div>}
                  <Parts.Overlay>
                    <InspectOutlines />
                  </Parts.Overlay>
                </Parts.World>
              </Parts.Pane>
              <FirstFrame />
            </Parts.Surface>
            <div className="toolbar">
              <div className="toolbar-search">{search}</div>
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
