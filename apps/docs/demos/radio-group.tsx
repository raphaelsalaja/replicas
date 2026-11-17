"use client";

import { RadioGroup } from "@replicas/ui";
import { useId } from "react";

const orderings = [
  { value: "priority", label: "Priority" },
  { value: "updated", label: "Last updated" },
  { value: "created", label: "Created" },
  { value: "manual", label: "Manual" },
];

const label = { display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)" };

export default function RadioGroupDemo() {
  const id = useId();

  return (
    <RadioGroup.Root aria-labelledby={id} defaultValue="priority">
      <div id={id} style={{ fontWeight: "var(--font-weight-medium)" }}>
        Ordering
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
