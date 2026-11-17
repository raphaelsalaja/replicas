"use client";

import { Checkbox, CheckboxGroup } from "@replicas/ui";
import { useId, useState } from "react";

const events = [
  { value: "assigned", label: "Issue assigned to me" },
  { value: "mentioned", label: "Mentions in comments" },
  { value: "status", label: "Status changes" },
];

const label = { display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)" };

export default function CheckboxGroupDemo() {
  const id = useId();
  const [value, setValue] = useState(["assigned", "mentioned"]);

  return (
    <CheckboxGroup
      aria-labelledby={id}
      value={value}
      onValueChange={setValue}
      allValues={events.map((event) => event.value)}
    >
      <label id={id} style={{ ...label, color: "var(--text-primary)", fontWeight: "var(--font-weight-medium)" }}>
        <Checkbox parent />
        Email notifications
      </label>
      {events.map((event) => (
        <label key={event.value} style={{ ...label, marginLeft: 22 }}>
          <Checkbox value={event.value} />
          {event.label}
        </label>
      ))}
    </CheckboxGroup>
  );
}
