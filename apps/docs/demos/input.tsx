"use client";

import { Input } from "@replicas/ui";

export default function InputDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 320 }}>
      <Input placeholder="Filter by label" aria-label="Filter by label" />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <Input variant="title" placeholder="Issue title" aria-label="Issue title" />
        <Input variant="description" placeholder="Add description…" aria-label="Description" />
      </div>
    </div>
  );
}
