"use client";

import { Input } from "@replicas/ui";

export default function InputDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 320 }}>
      <Input placeholder="Search by name" aria-label="Search by name" />
      <Input variant="flat" placeholder="Add description…" aria-label="Description" />
    </div>
  );
}
