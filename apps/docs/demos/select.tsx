"use client";

import { Select } from "@replicas/ui";

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "commenter", label: "Commenter" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
  { value: "owner", label: "Owner" },
];

export default function SelectDemo() {
  return (
    <Select.Root items={roles} defaultValue="viewer">
      <Select.Trigger aria-label="Role">
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        {roles.map((role, index) => (
          <Select.Item key={role.value} value={role.value} shortcut={index}>
            {role.label}
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  );
}
