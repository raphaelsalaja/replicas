"use client";

import { Separator } from "@replicas/ui";

export default function SeparatorDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 240, fontSize: "var(--font-size-small)" }}>
      <span style={{ color: "var(--text-primary)" }}>Quarterly report</span>
      <Separator />
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 16, color: "var(--text-tertiary)" }}>
        <span>12 pages</span>
        <Separator orientation="vertical" />
        <span>2.4 MB</span>
        <Separator orientation="vertical" />
        <span>PDF</span>
      </div>
    </div>
  );
}
