"use client";

import { TagInput } from "@replicas/ui";

const tags = ["Design", "Marketing", "Finance", "Research", "Sales", "Support"];

export default function TagInputDemo() {
  return (
    <div style={{ width: 320 }}>
      <TagInput items={tags} defaultValue={["Design", "Research"]} placeholder="Add tags…" aria-label="Tags" />
    </div>
  );
}
