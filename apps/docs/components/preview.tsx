import type { ReactNode } from "react";
import type { StyleId } from "@/lib/styles";

// The only place a docs page takes on a style. Popups open in the browser's top layer but stay inside this element,
// so they keep the style of the preview they came from.
export function Preview({ style, stack, children }: { style: StyleId; stack?: boolean; children: ReactNode }) {
  return (
    <div className="preview" data-style={style}>
      <div className="demo-stage" data-stack={stack || undefined}>
        {children}
      </div>
    </div>
  );
}
