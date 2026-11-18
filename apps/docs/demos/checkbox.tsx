"use client";

import { Checkbox } from "@replicas/ui";

const label = { display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)" };

export default function CheckboxDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <label style={label}>
        <Checkbox defaultChecked />
        Show hidden files
      </label>
      <label style={label}>
        <Checkbox />
        Show file extensions
      </label>
      <label style={label}>
        <Checkbox disabled />
        Show system files
      </label>
    </div>
  );
}
