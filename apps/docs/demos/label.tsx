"use client";

import { Input, Label } from "@replicas/ui";

export default function LabelDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 260 }}>
      <Label htmlFor="label-demo">Project name</Label>
      <Input id="label-demo" placeholder="Mobile App" />
    </div>
  );
}
