"use client";

import { Textarea } from "@replicas/ui";

export function DisabledState() {
  return <Textarea disabled defaultValue="Locked while the cycle is closed." rows={3} style={{ width: 320 }} aria-label="Notes" />;
}
