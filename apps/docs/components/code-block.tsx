"use client";

import { useState } from "react";
import { type ParseOptions, parse, render } from "sugar-high/core";
import * as javascript from "sugar-high/lang/javascript";

// The package's own `highlight` brings every language it knows with it.
// The cast is for its types, which disagree about one callback this doesn't use.
const highlight = (code: string) => render(parse(code, javascript as ParseOptions));

export function CodeBlock({ code, plain, title }: { code: string; plain?: boolean; title?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const button = (
    <button
      type="button"
      className="docs-button code-copy"
      data-variant={title ? "primary" : undefined}
      data-size="small"
      data-titled={title ? "" : undefined}
      onClick={copy}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );

  return (
    <div className={title ? "code-block code-block-titled" : "code-block"}>
      {title ? (
        <div className="code-head">
          <span className="code-title">{title}</span>
          {button}
        </div>
      ) : (
        button
      )}
      <div className="code-body">
        <pre className="code">
          {plain ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />}
        </pre>
      </div>
    </div>
  );
}
