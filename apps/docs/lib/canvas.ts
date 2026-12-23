import { createViewport, css, definePrimitive, live, type Viewport } from "@ui-sdk/core";

const MARGIN = 40;
// The panel floats over the right of the canvas, so fitting keeps clear of it.
const PANEL = 304;

// Switching style replaces the page. This keeps the canvas where it was.
let saved: Viewport | undefined;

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

export const canvas = definePrimitive({
  name: "canvas",
  state: () => ({ viewport: { x: MARGIN, y: MARGIN, zoom: 1 } as Viewport, ready: false }),
  live: ["viewport", "ready"],
  api: (context) => {
    let settling = true;
    const viewport = createViewport(context, {
      key: "viewport",
      surface: () => context.element("surface"),
      minZoom: () => 0.25,
      maxZoom: () => 3,
      set: (value) => {
        if (!settling) saved = value;
        context.store.set({ viewport: value });
        return true;
      },
    });

    const fit = () => {
      const surface = context.element("surface");
      const world = context.element("world");
      if (!surface || !world) return;
      const width = surface.clientWidth - PANEL;
      const height = surface.clientHeight;
      const zoom = Math.min((width - MARGIN * 2) / world.offsetWidth, (height - MARGIN * 2) / world.offsetHeight, 1);
      viewport.setViewport({
        zoom,
        x: (width - world.offsetWidth * zoom) / 2,
        y: (height - world.offsetHeight * zoom) / 2,
      });
    };

    // Fits again as fonts load or the window changes, until someone moves the canvas themselves.
    const settle = () => {
      if (saved) return;
      settling = true;
      fit();
      settling = false;
    };

    const start = () => {
      const surface = context.element("surface");
      const world = context.element("world");
      if (!surface || !world) return;
      if (saved) viewport.setViewport(saved);
      settle();
      settling = false;
      context.store.set({ ready: true });
      const observer = new ResizeObserver(settle);
      observer.observe(surface);
      observer.observe(world);
      return () => observer.disconnect();
    };

    return { viewport, fit, start };
  },
  slots: (slot) => ({
    surface: slot({
      attrs: () => ({ tabindex: "0", role: "region" }),
      bind: (_el, { api }) => whileWide(api.start),
      on: {
        wheel: (event, { api }) => {
          if (wide().matches) api.viewport.wheel(event);
        },
        pointerdown: (event, { api }) => {
          const target = event.target as Element;
          if (wide().matches && !target.closest("button, a, input")) api.viewport.pointerdown(event);
        },
        keydown: (event, { el, api }) => {
          if (!wide().matches || event.target !== el || api.viewport.keydown(event)) return;
          const step = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[event.key];
          if (!step || event.metaKey || event.ctrlKey || event.altKey) return;
          event.preventDefault();
          api.viewport.panBy(step[0], step[1]);
        },
      },
    }),
    // Turns the browser's own scrolling, from Tab and find in page, into pans.
    pane: slot({
      bind: (el, { api }) => whileWide(() => api.viewport.bindFindable(el)),
    }),
    world: slot({
      live: live((state, { api }) => ({
        style: api.viewport.style(state),
        "data-ready": state.ready ? "" : undefined,
      })),
    }),
    out: slot({ attrs: () => ({ type: "button" }), press: ({ api }) => api.viewport.zoomBy(1 / 1.25) }),
    in: slot({ attrs: () => ({ type: "button" }), press: ({ api }) => api.viewport.zoomBy(1.25) }),
    level: slot<{}, { zoom: number }>({
      state: ({ viewport }) => ({ zoom: Math.round(viewport.zoom * 100) }),
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.viewport.zoomTo(1),
    }),
    fit: slot({ attrs: () => ({ type: "button" }), press: ({ api }) => api.fit() }),
  }),
});
