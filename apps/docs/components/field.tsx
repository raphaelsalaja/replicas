"use client";

import type { ReactNode } from "react";
import { useCopied } from "./use-copied";

type FieldProps = { label: string; title?: string; token?: string; swatch?: ReactNode; copy: () => string; children: ReactNode };

// A value that copies when it is clicked.
export function Field({ label, title, token, swatch, copy: value, children }: FieldProps) {
  const { copied, copy } = useCopied();

  return (
    <button type="button" className="field" title={title} onClick={() => copy(value())}>
      {swatch}
      <span className="field-name">{label}</span>
      <span className="field-value">{copied ?? children}</span>
      {token && <span className="field-token">{token}</span>}
    </button>
  );
}
