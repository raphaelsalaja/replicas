"use client";

import { Tag } from "@replicas/ui";
import { useState } from "react";

const initial = [
  { label: "Urgent", color: "#eb5757" },
  { label: "Marketing", color: "#4ea7fc" },
  { label: "Design", color: "#bb87fc" },
];

export default function TagDemo() {
  const [tags, setTags] = useState(initial);

  return (
    <>
      {tags.map((tag) => (
        <Tag
          key={tag.label}
          color={tag.color}
          onRemove={() => setTags((current) => current.filter((item) => item !== tag))}
          removeLabel={`Remove ${tag.label}`}
        >
          {tag.label}
        </Tag>
      ))}
      <Tag>Plain</Tag>
    </>
  );
}
