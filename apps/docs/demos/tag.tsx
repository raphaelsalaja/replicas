"use client";

import { Tag } from "@replicas/ui";
import { useState } from "react";

const initial = [
  { label: "Bug", color: "#eb5757" },
  { label: "Feature", color: "#5e6ad2" },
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
