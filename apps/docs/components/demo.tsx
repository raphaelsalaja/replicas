import type { ReactNode } from "react";
import { CodeBlock } from "./code-block";

export function Demo({ children, code }: { children?: ReactNode; code?: string }) {
  return (
    <div className="example" id="demo">
      <div className="demo-stage">{children ?? <p className="demo-empty">Not built yet</p>}</div>
      {code ? <CodeBlock code={code} className="example-code" fold /> : null}
    </div>
  );
}
