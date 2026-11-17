"use client";

import { Switch } from "@replicas/ui";

export default function SwitchDemo() {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-tertiary)" }}>
      <Switch />
      Create more
    </label>
  );
}
