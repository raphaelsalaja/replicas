"use client";

import { useState } from "react";
import { highlight } from "sugar-high";

const FOLD = 8;

type CodeBlockProps = { code: string; className?: string; plain?: boolean; fold?: boolean };

export function CodeBlock({ code, className, plain, fold }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const foldable = fold && code.split("\n").length > FOLD;

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={className ? `code-block ${className}` : "code-block"}
      data-folded={(foldable && !open) || undefined}
    >
      <button type="button" className="code-copy" onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="code">
        {plain ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />}
      </pre>
      {foldable && (
        <button type="button" className="code-fold" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="code-fold-pill">{open ? "Hide code" : "Show code"}</span>
        </button>
      )}
    </div>
  );
}
