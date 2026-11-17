"use client";

import { Textarea } from "@replicas/ui";

export default function TextareaDemo() {
  return <Textarea placeholder="Add a description…" rows={4} style={{ width: 320 }} aria-label="Description" />;
}
