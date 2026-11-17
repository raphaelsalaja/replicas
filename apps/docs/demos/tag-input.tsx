"use client";

import { TagInput } from "@replicas/ui";

const labels = ["Bug", "Feature", "Design", "Performance", "Security", "Documentation"];

export default function TagInputDemo() {
  return (
    <div style={{ width: 320 }}>
      <TagInput items={labels} defaultValue={["Bug", "Design"]} placeholder="Add labels…" aria-label="Labels" />
    </div>
  );
}
