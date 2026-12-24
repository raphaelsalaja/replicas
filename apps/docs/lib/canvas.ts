import { createViewport, definePrimitive, live, type Viewport } from "@ui-sdk/core";

// Frames fill whole cells of one grid, so their edges line up whatever is inside them.
const CELL = { width: 200, height: 100 };
const GAP = 40;
const LABEL = 30;
const STAGE = 96;
// Room left around a frame. The zoom control floats over the bottom.
const INSET = { top: 32, right: 40, bottom: 88, left: 40 };
const FLIGHT = 450;

type Box = { left: number; top: number; width: number; height: number };
type Point = { x: number; y: number; target: Element; deep: boolean };
type CanvasOptions = {
  current?: string;
  // How far out it may go to show everything, when nothing is open.
  overview?: number;
  onSelect?: (item: string) => void;
  // A click is for looking at what is under it, so the canvas stays where it is.
  inspecting?: boolean;
  // Without a point it lets go of whatever was picked, and says whether there was anything.
  onInspect?: (point?: Point) => boolean;
};

// Switching style replaces the page. Once someone has moved the canvas, this puts the frame they were looking at back
// where it was.
let kept: { zoom: number; item: string; x: number; y: number } | undefined;

// Below this the frames are a plain list that scrolls with the page.
const wide = () => matchMedia("(min-width: 64rem)");

const whileWide = (start: () => (() => void) | undefined) => {
  const query = wide();
  let stop: (() => void) | undefined;
  const update = () => {
    stop?.();
    stop = query.matches ? start() : undefined;
  };
  update();
  query.addEventListener("change", update);
  return () => {
    query.removeEventListener("change", update);
    stop?.();
  };
};

const popup = "[popover], dialog, [class*='backdrop']";
// Pictures that copy when clicked. They fill most of a frame, so dragging one still moves the canvas.
const cell = "[data-cell]";
const control = `a, button, input, textarea, select, label, [role], [tabindex], .ui-slider, .ui-scroll-area, .ui-context-menu-trigger, ${popup}`;

const isControl = (target: Element, surface: Element) => {
  const found = target.closest(control);
  return found !== null && found !== surface && surface.contains(found) && !found.matches(cell);
};

// A list inside a frame scrolls first, and the canvas pans once it can't go further.
function scrollsItself(event: WheelEvent, world: Element) {
  if (event.ctrlKey || event.metaKey) return false;
  for (let el = event.target as Element | null; el && el !== world; el = el.parentElement) {
    if (el.matches(popup)) return true;
    if (el.scrollHeight <= el.clientHeight || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (event.deltaY < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
  }
  return false;
}

// For what keeps its size on screen as the canvas is scaled. Set only where it is read: on the world, every element in
// every frame would be restyled on each step of a zoom. Labels do shrink, but less, so they can be read from far out.
const sized = {
  live: live(({ viewport: { zoom } }: { viewport: Viewport }) => ({
    style: `--label:${Math.min(Math.max(0.75 / zoom, 1), 3).toFixed(2)};--zoomed:${(1 / zoom).toFixed(3)}`,
  })),
};

export const canvas = definePrimitive({
  name: "canvas",
  options: { current: "string", overview: "number", onSelect: "callback", inspecting: "boolean", onInspect: "callback" },
  state: (_options: CanvasOptions) => ({ viewport: { x: INSET.left, y: INSET.top, zoom: 1 } as Viewport, ready: false }),
  live: ["viewport", "ready"],
  api: (context) => {
    let boxes = new Map<string, Box>();
    let flight = 0;
    let press: { x: number; y: number; target: Element } | undefined;
    let staying = false;

    const viewport = createViewport(context, {
      key: "viewport",
      surface: () => context.element("surface"),
      minZoom: () => 0.05,
      maxZoom: () => 3,
      set: (value, { reason }) => {
        if (reason !== "imperative") {
          cancelAnimationFrame(flight);
          keep(value);
        }
        context.store.set({ viewport: value });
        return true;
      },
    });

    const area = () => {
      const surface = context.element("surface");
      const width = (surface?.clientWidth ?? 0) - INSET.left - INSET.right;
      const height = (surface?.clientHeight ?? 0) - INSET.top - INSET.bottom;
      return { width, height, x: INSET.left + width / 2, y: INSET.top + height / 2 };
    };

    const keep = ({ x, y, zoom }: Viewport) => {
      const middle = area();
      let nearest = Number.POSITIVE_INFINITY;
      for (const [item, box] of boxes) {
        const at = { x: x + (box.left + box.width / 2) * zoom, y: y + (box.top + box.height / 2) * zoom };
        const distance = Math.hypot(at.x - middle.x, at.y - middle.y);
        if (distance >= nearest) continue;
        nearest = distance;
        kept = { zoom, item, ...at };
      }
    };

    const pack = () => {
      const world = context.element("world");
      const grid = world?.querySelector<HTMLElement>("[data-grid]");
      if (!world || !grid) return;
      const frames = [...grid.querySelectorAll<HTMLElement>("[data-item]")];
      // Bodies stretch to fill their cells, so they are measured without that.
      grid.dataset.measuring = "";
      const spans = frames.map((frame) => {
        const body = frame.querySelector<HTMLElement>("[data-body]");
        return {
          columns: Math.ceil(((body?.offsetWidth ?? 0) + STAGE + GAP) / (CELL.width + GAP)),
          rows: Math.ceil(((body?.offsetHeight ?? 0) + STAGE + LABEL + GAP) / (CELL.height + GAP)),
        };
      });
      delete grid.dataset.measuring;
      const cells = spans.reduce((sum, { columns, rows }) => sum + columns * rows, 0);
      const columns = Math.max(Math.ceil(Math.sqrt(cells * 1.05)), ...spans.map((span) => span.columns));
      grid.style.gridTemplateColumns = `repeat(${columns}, ${CELL.width}px)`;
      frames.forEach((frame, index) => {
        frame.style.gridArea = `span ${spans[index].rows} / span ${spans[index].columns}`;
      });
      boxes = new Map(
        [...world.querySelectorAll<HTMLElement>("[data-item]")].map((frame) => [
          frame.dataset.item ?? "",
          { left: frame.offsetLeft, top: frame.offsetTop, width: frame.offsetWidth, height: frame.offsetHeight },
        ]),
      );
    };

    const place = (box: Box, least: number): Viewport => {
      const { width, height, x, y } = area();
      const zoom = Math.max(Math.min(width / box.width, height / box.height, 1), least);
      const start = (middle: number, inset: number, room: number, offset: number, size: number) =>
        size * zoom > room ? inset - offset * zoom : middle - (offset + size / 2) * zoom;
      return {
        zoom,
        x: start(x, INSET.left, width, box.left, box.width),
        y: start(y, INSET.top, height, box.top, box.height),
      };
    };

    const everything = (least: number) => {
      const grid = context.element("world")?.querySelector<HTMLElement>("[data-grid]");
      return place({ left: 0, top: 0, width: grid?.offsetWidth ?? 1, height: grid?.offsetHeight ?? 1 }, least);
    };

    const aim = () => {
      const box = boxes.get(context.options().current ?? "");
      // A frame is always shown at its full width. One too tall to fit starts at its top.
      return box ? place(box, Math.min(area().width / box.width, 0.6)) : everything(context.options().overview ?? 0);
    };

    const fly = (to: Viewport) => {
      cancelAnimationFrame(flight);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        viewport.setViewport(to);
        return;
      }
      const from = viewport.get();
      const middle = area();
      const centre = ({ x, y, zoom }: Viewport) => ({ x: (middle.x - x) / zoom, y: (middle.y - y) / zoom });
      const [a, b] = [centre(from), centre(to)];
      const began = performance.now();
      const step = (now: number) => {
        const t = Math.min(Math.max((now - began) / FLIGHT, 0), 1);
        const eased = 1 - (1 - t) ** 4;
        const zoom = from.zoom * (to.zoom / from.zoom) ** eased;
        viewport.setViewport({
          zoom,
          x: middle.x - (a.x + (b.x - a.x) * eased) * zoom,
          y: middle.y - (a.y + (b.y - a.y) * eased) * zoom,
        });
        if (t < 1) flight = requestAnimationFrame(step);
      };
      flight = requestAnimationFrame(step);
    };

    const settle = () => {
      cancelAnimationFrame(flight);
      pack();
      const box = kept && boxes.get(kept.item);
      if (!kept || !box) {
        kept = undefined;
        viewport.setViewport(aim());
        return;
      }
      const { zoom, x, y } = kept;
      viewport.setViewport({ zoom, x: x - (box.left + box.width / 2) * zoom, y: y - (box.top + box.height / 2) * zoom });
    };

    // Lays out again as fonts load or the window changes.
    const start = () => {
      const surface = context.element("surface");
      if (!surface) return;
      settle();
      context.store.set({ ready: true });
      const observer = new ResizeObserver(settle);
      observer.observe(surface);
      for (const body of surface.querySelectorAll("[data-body]")) observer.observe(body);
      return () => {
        observer.disconnect();
        cancelAnimationFrame(flight);
      };
    };

    let { current } = context.options();
    context.onOptions((options) => {
      if (options.current === current) return;
      current = options.current;
      kept = undefined;
      if (staying) {
        staying = false;
        keep(viewport.get());
        return;
      }
      if (context.store.get().ready && wide().matches) fly(aim());
    });

    // Leaves the canvas where it is, since nothing new was picked to look at.
    const deselect = () => {
      if (!boxes.has(context.options().current ?? "")) return;
      staying = true;
      context.options().onSelect?.("/");
    };

    return {
      viewport,
      start,
      // Lets go of the part first, then of its component.
      escape: () => {
        if (!context.options().onInspect?.()) deselect();
      },
      fit: () => {
        kept = undefined;
        fly(everything(0));
      },
      press: (event: PointerEvent) => {
        press = { x: event.clientX, y: event.clientY, target: event.target as Element };
      },
      // A drag ends in a click too, so only one that stayed put opens the frame under it.
      click: (event: MouseEvent, surface?: HTMLElement | null) => {
        if (!press || Math.hypot(event.clientX - press.x, event.clientY - press.y) > 4) return;
        const { target } = press;
        const { current, inspecting, onInspect, onSelect } = context.options();
        const item = target.closest<HTMLElement>("[data-item]")?.dataset.item;
        press = undefined;
        if (inspecting) {
          // Nothing in a frame takes focus while inspecting, and the canvas needs it to hear Escape.
          surface?.focus({ preventScroll: true });
          onInspect?.({ x: event.clientX, y: event.clientY, target, deep: event.metaKey || event.ctrlKey });
        } else {
          const picture = target.closest<HTMLElement>(cell);
          if (picture) return picture.click();
          onInspect?.();
        }
        if (!item) deselect();
        else if (item !== current) {
          staying = Boolean(inspecting);
          onSelect?.(item);
        }
      },
    };
  },
  slots: (slot) => ({
    surface: slot({
      attrs: () => ({ tabindex: "0", role: "region" }),
      bind: (_el, { api }) => whileWide(api.start),
      on: {
        wheel: (event, { el, api }) => {
          const world = el?.querySelector("[data-world]");
          if (wide().matches && world && !scrollsItself(event, world)) api.viewport.wheel(event);
        },
        pointerdown: (event, { el, api }) => {
          if (!el || !wide().matches || isControl(event.target as Element, el)) return;
          api.press(event);
          api.viewport.pointerdown(event);
        },
        click: (event, { el, api }) => api.click(event, el),
        keydown: (event, { el, api }) => {
          if (!wide().matches || event.target !== el || api.viewport.keydown(event)) return;
          if (event.key === "Escape") return api.escape();
          const step = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[event.key];
          if (!step || event.metaKey || event.ctrlKey || event.altKey) return;
          event.preventDefault();
          api.viewport.panBy(step[0], step[1], { reason: "zoom-key" });
        },
      },
    }),
    // Turns the browser's own scrolling, from Tab and find in page, into pans.
    pane: slot({
      bind: (el, { api }) => whileWide(() => api.viewport.bindFindable(el)),
    }),
    world: slot({
      attrs: () => ({ "data-world": "" }),
      live: live((state, { api }) => ({
        // Without the variable at its end, which every element in every frame inherits, so each step of a zoom would
        // restyle them all.
        style: api.viewport.style(state).replace(/;--canvas-zoom:[^;]*/, ""),
        "data-ready": state.ready ? "" : undefined,
      })),
    }),
    // Keyed, because there is one for every frame.
    label: slot<{ value: string }>({ ...sized, props: { value: "string" } }),
    overlay: slot(sized),
    out: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.viewport.zoomBy(1 / 1.25, undefined, { reason: "zoom-key" }),
    }),
    in: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.viewport.zoomBy(1.25, undefined, { reason: "zoom-key" }),
    }),
    level: slot<{}, { zoom: number }>({
      state: ({ viewport }) => ({ zoom: Math.round(viewport.zoom * 100) }),
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.viewport.zoomTo(1, undefined, { reason: "zoom-key" }),
    }),
    fit: slot({ attrs: () => ({ type: "button" }), press: ({ api }) => api.fit() }),
  }),
});
