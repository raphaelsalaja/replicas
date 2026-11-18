"use client";

import { useState } from "react";
import { highlight } from "sugar-high";

export function CodeBlock({ code, className, plain }: { code: string; className?: string; plain?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={className ? `code-block ${className}` : "code-block"}>
      <button type="button" className="code-copy" onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="code">
        {plain ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />}
      </pre>
    </div>
  );
}
