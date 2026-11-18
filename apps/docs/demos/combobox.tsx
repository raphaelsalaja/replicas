"use client";

import { Combobox } from "@replicas/ui";

const statuses = ["Draft", "In review", "Approved", "Published", "Archived"];

export default function ComboboxDemo() {
  return (
    <Combobox.Root items={statuses} defaultValue="Draft">
      <Combobox.Trigger aria-label="Status">
        <Combobox.Value />
      </Combobox.Trigger>
      <Combobox.Popup aria-label="Change status">
        <Combobox.Input placeholder="Change status..." />
        <Combobox.Empty>No results</Combobox.Empty>
        <Combobox.List>
          {(status: string) => (
            <Combobox.Item key={status} value={status} shortcut={statuses.indexOf(status) + 1}>
              {status}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Popup>
    </Combobox.Root>
  );
}
