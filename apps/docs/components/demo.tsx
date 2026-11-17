"use client";

import { demos } from "@/demos";
import { CodeBlock } from "./code-block";

export function Demo({ slug, code }: { slug: string; code?: string }) {
  const Component = demos[slug];

  return (
    <div className="example" id="demo">
      <div className="demo-stage">{Component ? <Component /> : <p className="demo-empty">Not built yet</p>}</div>
      {code ? <CodeBlock code={code} className="example-code" /> : null}
    </div>
  );
}
