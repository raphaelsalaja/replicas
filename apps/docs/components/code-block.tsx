"use client";

import { type ParseOptions, parse, render } from "sugar-high/core";
import * as javascript from "sugar-high/lang/javascript";
import { useCopied } from "./use-copied";

// The package's own `highlight` brings every language it knows with it.
// The cast is for its types, which disagree about one callback this doesn't use.
const highlight = (code: string) => render(parse(code, javascript as ParseOptions));

export function CodeBlock({ code }: { code: string }) {
  const { copied, copy } = useCopied();

  return (
    <div className="code-block">
      <button type="button" className="docs-button code-copy" onClick={() => copy(code)}>
        {copied ?? "Copy"}
      </button>
      <pre className="code">
        <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
      </pre>
    </div>
  );
}
