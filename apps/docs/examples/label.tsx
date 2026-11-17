"use client";

import { Input, Label } from "@replicas/ui";

export const features = { Required: "required", Optional: "optional" };

export function Required() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 260 }}>
      <Label htmlFor="label-required" required>
        Email
      </Label>
      <Input id="label-required" type="email" placeholder="you@company.com" />
    </div>
  );
}

export function Optional() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 260 }}>
      <Label htmlFor="label-optional" optional>
        Phone
      </Label>
      <Input id="label-optional" type="tel" />
    </div>
  );
}
