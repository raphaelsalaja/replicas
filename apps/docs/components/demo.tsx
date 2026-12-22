import type { ReactNode } from "react";
import type { StyleId } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { Preview } from "./preview";

export function Demo({ style, children, code }: { style: StyleId; children?: ReactNode; code?: string }) {
  return (
    <div className="example" id="demo">
      <Preview style={style}>{children ?? <p className="demo-empty">Not built yet</p>}</Preview>
      {code ? <CodeBlock code={code} className="example-code" fold /> : null}
    </div>
  );
}
