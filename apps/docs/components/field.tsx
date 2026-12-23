"use client";

import { type ReactNode, useEffect, useState } from "react";

type FieldProps = { label: string; title?: string; token?: string; swatch?: ReactNode; copy: () => string; children: ReactNode };

// A value that copies when it is clicked.
export function Field({ label, title, token, swatch, copy, children }: FieldProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      className="field"
      title={title}
      onClick={async () => {
        await navigator.clipboard.writeText(copy());
        setCopied(true);
      }}
    >
      {swatch}
      <span className="field-name">{label}</span>
      <span className="field-value">{copied ? "Copied" : children}</span>
      {token && <span className="field-token">{token}</span>}
    </button>
  );
}
