"use client";

import { Separator } from "@replicas/ui";

export default function SeparatorDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 240, fontSize: "var(--font-size-small)" }}>
      <span style={{ color: "var(--text-primary)" }}>Cycle 24</span>
      <Separator />
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 16, color: "var(--text-tertiary)" }}>
        <span>12 issues</span>
        <Separator orientation="vertical" />
        <span>3 in progress</span>
        <Separator orientation="vertical" />
        <span>67%</span>
      </div>
    </div>
  );
}
