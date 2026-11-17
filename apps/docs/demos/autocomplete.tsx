"use client";

import { Autocomplete } from "@replicas/ui";

const assignees = ["Alex Rivera", "Jordan Lee", "Morgan Chen", "Sam Patel", "Taylor Kim"];

export default function AutocompleteDemo() {
  return (
    <Autocomplete.Root items={assignees}>
      <Autocomplete.Input aria-label="Assignee" placeholder="Assign to..." />
      <Autocomplete.Popup>
        <Autocomplete.Empty>No people found</Autocomplete.Empty>
        <Autocomplete.List>
          {(name: string) => (
            <Autocomplete.Item key={name} value={name}>
              {name}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Popup>
    </Autocomplete.Root>
  );
}
