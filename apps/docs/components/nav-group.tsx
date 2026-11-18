"use client";

import { type ReactNode, useEffect, useState } from "react";
import { useDocsPath } from "./nav-link";

export function NavGroup({ label, hrefs, children }: { label: string; hrefs: string[]; children: ReactNode }) {
  const pathname = useDocsPath();
  const active = hrefs.includes(pathname);
  const [open, setOpen] = useState(active);

  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  return (
    <details className="nav-group" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="nav-label">{label}</summary>
      {children}
    </details>
  );
}
