"use client";

import { Checkbox } from "@replicas/ui";

const label = { display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)" };

export default function CheckboxDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <label style={label}>
        <Checkbox defaultChecked />
        Show sub-issues
      </label>
      <label style={label}>
        <Checkbox />
        Show empty groups
      </label>
      <label style={label}>
        <Checkbox disabled />
        Show triage issues
      </label>
    </div>
  );
}
