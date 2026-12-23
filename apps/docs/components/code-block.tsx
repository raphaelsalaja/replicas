"use client";

import { useState } from "react";
import { highlight } from "sugar-high";
import { ArrowRightIcon } from "./icons";

const FOLD = 8;

type CodeBlockProps = {
  code: string;
  className?: string;
  plain?: boolean;
  fold?: boolean;
  title?: string;
  copyable?: boolean;
  foldLabels?: [string, string];
};

export function CodeBlock({
  code,
  className,
  plain,
  fold,
  title,
  copyable = true,
  foldLabels = ["Show code", "Hide code"],
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const foldable = fold && code.split("\n").length > FOLD;

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const button = copyable && (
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
    <div
      className={["code-block", title && "code-block-titled", className].filter(Boolean).join(" ")}
      data-folded={(foldable && !open) || undefined}
    >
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
        {foldable && (
          <button type="button" className="code-fold" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="docs-button code-fold-pill" data-size="small">
              <ArrowRightIcon />
              {open ? foldLabels[1] : foldLabels[0]}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
