"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { toJsx } from "@/lib/jsx";
import { cssOf, getVersion, pickVersion, usePickedVersion } from "@/lib/version";
import { useFrame } from "./frame-context";
import { useDev } from "./inspector";

type CellProps = { id: string; title: string; labels?: string[]; code: ReactNode; children: ReactNode };

// A picture of one version, so what is in it takes no focus and no clicks. In an open frame, a click copies its code.
export function Cell({ id: key, title, labels = [], code, children }: CellProps) {
  const { item, style, current } = useFrame();
  const { dev } = useDev();
  const id = `${item}#${key}`;
  const picked = usePickedVersion(id);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    const jsx = typeof code === "string" ? code : toJsx(code);
    if (ref.current && getVersion()?.id !== id) pickVersion({ id, item, style, title, labels, code: jsx, css: cssOf(ref.current, style) });
    // A browser can refuse the clipboard. The code still shows in the sidebar, with its own Copy.
    await navigator.clipboard.writeText(jsx).then(
      () => setCopied(true),
      () => {},
    );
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
            if (event.detail === 0 || !matchMedia("(min-width: 64rem)").matches) copy();
          }}
        >
          <span role="status">{copied ? "Copied" : "Copy"}</span>
        </button>
      )}
    </>
  );
}
