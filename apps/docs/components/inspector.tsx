"use client";

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import {
  createContext,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { type Inspection, inspect, partName, partsAround, pickPart, toCss } from "@/lib/inspect";
import { toHex } from "@/lib/hex";
import type { StyleId } from "@/lib/styles";
import { CssCode } from "./css-code";
import { Field } from "./field";
import { useDocsPath } from "./nav-link";
import { PanelRows, PanelSection } from "./panel-section";

type Box = { left: number; top: number; width: number; height: number };
type Picked = { el: HTMLElement; item?: string; box: Box; details: Inspection };
type Point = { x: number; y: number; target: Element; deep: boolean };
type Inspector = {
  picked?: Picked;
  hovered?: Box;
  // Says whether there was anything to clear.
  pick: (point?: Point) => boolean;
  open: (el: Element) => void;
  hover: (event?: PointerEvent) => void;
};

// Apart, so that pointing at things doesn't render every frame again.
const Mode = createContext<{ dev: boolean; setDev: (dev: boolean) => void }>({ dev: false, setDev: () => {} });
const Context = createContext<Inspector | null>(null);

export const useDev = () => use(Mode);

function useInspector() {
  const context = use(Context);
  if (!context) throw new Error("useInspector must be used inside InspectorProvider");
  return context;
}

// There is only room to point at things and read about them side by side in a wide window.
const wide = "(min-width: 64rem)";
const subscribe = (callback: () => void) => {
  const query = matchMedia(wide);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

// Measured inside the canvas, so an outline moves and scales with what it is around.
function measure(el: Element): Box {
  const world = el.closest<HTMLElement>("[data-world]");
  const [box, origin] = [el.getBoundingClientRect(), world?.getBoundingClientRect()];
  if (!world || !origin) return box;
  const zoom = origin.width / world.offsetWidth;
  return { left: (box.left - origin.left) / zoom, top: (box.top - origin.top) / zoom, width: box.width / zoom, height: box.height / zoom };
}

const styleOf = (el: Element) => el.closest<HTMLElement>("[data-style]")?.dataset.style as StyleId;

// Switching style replaces the page, so this is kept for the next one.
let chosen = false;

export function InspectorProvider({ children }: { children: (inspector: Inspector, dev: boolean) => ReactNode }) {
  const path = useDocsPath();
  const roomy = useSyncExternalStore(
    subscribe,
    () => matchMedia(wide).matches,
    () => true,
  );
  const [on, setOn] = useState(chosen);
  const [picked, setPicked] = useState<Picked>();
  const [hovered, setHovered] = useState<Box>();
  const over = useRef<Element>(undefined);
  const dev = on && roomy;

  const setDev = useCallback((value: boolean) => {
    chosen = value;
    setOn(value);
    setPicked(undefined);
    setHovered(undefined);
  }, []);

  const open = useCallback(
    (el: Element) => {
      if (!(el instanceof HTMLElement)) return;
      over.current = undefined;
      setHovered(undefined);
      setPicked({ el, item: el.closest<HTMLElement>("[data-item]")?.dataset.item, box: measure(el), details: inspect(el, styleOf(el)) });
    },
    [],
  );

  const frameOf = (target: EventTarget) => (target as Element).closest?.(".canvas-frame[data-component]");

  const inspector: Inspector = {
    picked: dev ? picked : undefined,
    hovered: dev ? hovered : undefined,
    open,
    pick: (point) => {
      const frame = point && frameOf(point.target);
      const el = frame && pickPart(frame, point.x, point.y, picked?.el, point.deep);
      if (el) open(el);
      else setPicked(undefined);
      return Boolean(el ?? picked);
    },
    hover: (event) => {
      const frame = event && event.buttons === 0 && frameOf(event.target);
      const el = frame ? pickPart(frame, event.clientX, event.clientY, picked?.el, event.metaKey || event.ctrlKey) : undefined;
      if (el === over.current) return;
      over.current = el;
      setHovered(el && measure(el));
    },
  };

  // Another page was opened some other way, such as from the layers.
  useEffect(() => {
    setPicked((current) => (current?.item === path ? current : undefined));
  }, [path]);

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setPicked((current) => current && { ...current, details: inspect(current.el, styleOf(current.el)) }),
    );
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "D" || !event.shiftKey || event.metaKey || event.ctrlKey || event.altKey || !roomy) return;
      if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable], dialog")) return;
      event.preventDefault();
      setDev(!chosen);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [roomy, setDev]);

  return (
    <Mode value={useMemo(() => ({ dev, setDev }), [dev, setDev])}>
      <Context value={inspector}>{children(inspector, dev)}</Context>
    </Mode>
  );
}

export function ModeSwitch() {
  const { dev, setDev } = useDev();

  return (
    <ToggleGroup
      className="mode-switch"
      aria-label="Mode"
      value={[dev ? "dev" : "view"]}
      onValueChange={(value: string[]) => {
        if (value[0]) setDev(value[0] === "dev");
      }}
    >
      <Toggle className="mode-choice" value="view" title="Use the components (⇧D)">
        View
      </Toggle>
      <Toggle className="mode-choice" value="dev" title="Click any part to see its properties (⇧D)">
        Dev
      </Toggle>
    </ToggleGroup>
  );
}

export function InspectOutlines() {
  const { picked, hovered } = useInspector();
  const at = ({ left, top, width, height }: Box): CSSProperties => ({ left, top, width, height });

  return (
    <>
      {hovered && <div className="inspect-box" style={at(hovered)} aria-hidden />}
      {picked && (
        <div className="inspect-box" data-picked="" style={at(picked.box)} aria-hidden>
          <span>
            {Math.round(picked.box.width)} × {Math.round(picked.box.height)}
          </span>
        </div>
      )}
    </>
  );
}

export const usePicked = () => {
  const { picked } = useInspector();
  return picked?.details;
};

export function InspectHint() {
  return (
    <div className="panel-section">
      <p>Click any part of a component to see its properties. Click again to go a level deeper, or hold ⌘ to go straight to the smallest part.</p>
    </div>
  );
}

export function InspectDetails() {
  const { picked, open } = useInspector();
  if (!picked) return null;
  const { el, details } = picked;
  const parents = partsAround(el).slice(0, -1);

  return (
    <div role="status" aria-label={`${details.name} Properties`}>
      {parents.length > 0 && (
        <nav className="panel-section inspect-parents" aria-label="Inside">
          {parents.map((parent, index) => (
            <button key={index} type="button" className="panel-more" onClick={() => open(parent)}>
              {partName(parent)}
            </button>
          ))}
          <span aria-current="true">{details.name}</span>
        </nav>
      )}
      {details.properties.length > 0 && (
        <PanelSection title="Properties">
          <PanelRows rows={details.properties} />
        </PanelSection>
      )}
      {details.sections.map(({ title, items }) => (
        <PanelSection key={title} title={title}>
          <ul className="panel-tokens">
            {items.map(({ label, value, token, color }) => (
              <li key={label}>
                <Field
                  label={label}
                  title={value}
                  token={token}
                  copy={() => value}
                  swatch={
                    color && (
                      <span className="field-swatch">
                        <span style={{ background: value }} />
                      </span>
                    )
                  }
                >
                  {color ? toHex(value) : value}
                </Field>
              </li>
            ))}
          </ul>
        </PanelSection>
      ))}
      <PanelSection title="CSS">
        <CssCode code={toCss(details)} />
        <Field label="Copy CSS" copy={() => toCss(details)}>
          {null}
        </Field>
      </PanelSection>
    </div>
  );
}
