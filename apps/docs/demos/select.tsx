"use client";

import { Select } from "@replicas/ui";

const priorities = [
  { value: "none", label: "No priority" },
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function SelectDemo() {
  return (
    <Select.Root items={priorities} defaultValue="none">
      <Select.Trigger aria-label="Priority">
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        {priorities.map((priority, index) => (
          <Select.Item key={priority.value} value={priority.value} shortcut={index}>
            {priority.label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  );
}
