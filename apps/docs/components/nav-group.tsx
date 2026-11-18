"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

export function NavGroup({ label, hrefs, children }: { label: string; hrefs: string[]; children: ReactNode }) {
  const pathname = usePathname();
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
