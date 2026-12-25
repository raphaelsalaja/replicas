"use client";

import { type ReactNode, useRef } from "react";
import { wide } from "@/lib/canvas";
import { toJsx } from "@/lib/jsx";
import { cssOf, getVersion, pickVersion, usePickedVersion } from "@/lib/version";
import { useFrame } from "./frame-context";
import { useDev } from "./inspector";
import { useCopied } from "./use-copied";

type CellProps = { id: string; title: string; labels?: string[]; code: ReactNode; children: ReactNode };

// A picture of one version, so what is in it takes no focus and no clicks. In an open frame, a click copies its code.
export function Cell({ id: key, title, labels = [], code, children }: CellProps) {
  const { item, style, current } = useFrame();
  const { dev } = useDev();
  const id = `${item}#${key}`;
  const picked = usePickedVersion(id);
  const { copied, copy: write } = useCopied();
  const ref = useRef<HTMLDivElement>(null);

  const copy = () => {
    const jsx = typeof code === "string" ? code : toJsx(code);
    if (ref.current && getVersion()?.id !== id) pickVersion({ id, item, style, title, labels, code: jsx, css: cssOf(ref.current, style) });
    // A browser can refuse the clipboard. The code still shows in the sidebar, with its own Copy.
    write(jsx);
  };

  return (
    <>
      <div ref={ref} className="cell" inert>
        {children}
      </div>
      {current && !dev && (
        <button
          type="button"
          className="cell-copy"
          data-cell=""
          data-picked={picked || undefined}
          aria-label={`Copy ${[title, ...labels].join(", ")}`}
          // In a wide window a click may be the end of a drag, so the canvas decides and clicks this itself.
          onClick={(event) => {
            if (event.detail === 0 || !wide().matches) copy();
          }}
        >
          <span role="status">{copied ?? "Copy"}</span>
        </button>
      )}
    </>
  );
}
