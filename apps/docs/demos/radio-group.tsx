"use client";

import { RadioGroup } from "@replicas/ui";
import { useId } from "react";

const orderings = [
  { value: "name", label: "Name" },
  { value: "updated", label: "Last updated" },
  { value: "created", label: "Created" },
  { value: "size", label: "Size" },
];

const label = { display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)" };

export default function RadioGroupDemo() {
  const id = useId();

  return (
    <RadioGroup.Root aria-labelledby={id} defaultValue="name">
      <div id={id} style={{ fontWeight: "var(--font-weight-medium)" }}>
        Sort by
      </div>
      {orderings.map((ordering) => (
        <label key={ordering.value} style={label}>
          <RadioGroup.Item value={ordering.value} />
          {ordering.label}
        </label>
      ))}
    </RadioGroup.Root>
  );
}
