"use client";

import { Autocomplete } from "@replicas/ui";

const people = ["Alex Rivera", "Jordan Lee", "Morgan Chen", "Sam Patel", "Taylor Kim"];

export default function AutocompleteDemo() {
  return (
    <Autocomplete.Root items={people}>
      <Autocomplete.Input aria-label="Person" placeholder="Search people..." />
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
