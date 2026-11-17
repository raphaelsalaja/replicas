"use client";

import { Input } from "@replicas/ui";

export function DisabledState() {
  return <Input disabled placeholder="Read only" aria-label="Read only" />;
}

export function Invalid() {
  return <Input aria-invalid defaultValue="not-an-email" aria-label="Email" />;
}
