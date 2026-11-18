"use client";

import { Button, CommandPalette, Kbd } from "@replicas/ui";
import { useState } from "react";

type Item = { value: string; label: string; shortcut?: string };
type Group = { value: string; items: Item[] };

const groups: Group[] = [
  {
    value: "Actions",
    items: [
      { value: "new-file", label: "New file", shortcut: "N" },
      { value: "upload", label: "Upload file", shortcut: "U" },
      { value: "invite", label: "Invite members", shortcut: "I" },
    ],
  },
  {
    value: "Navigation",
    items: [
      { value: "home", label: "Go to home", shortcut: "G H" },
      { value: "recent", label: "Go to recent", shortcut: "G R" },
      { value: "settings", label: "Open settings", shortcut: "G S" },
    ],
  },
];

export default function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);

  return (
    <CommandPalette.Root open={open} onOpenChange={setOpen}>
      <CommandPalette.Trigger render={<Button />}>
        Open command menu <Kbd>⌘K</Kbd>
      </CommandPalette.Trigger>
      <CommandPalette.Popup items={groups}>
        <CommandPalette.Input placeholder="Type a command or search…" />
        <CommandPalette.Empty>No results</CommandPalette.Empty>
        <CommandPalette.List>
          {(group: Group) => (
            <CommandPalette.Group key={group.value} items={group.items}>
              <CommandPalette.GroupLabel>{group.value}</CommandPalette.GroupLabel>
              <CommandPalette.Collection>
                {(item: Item) => (
                  <CommandPalette.Item
                    key={item.value}
                    value={item}
                    shortcut={item.shortcut}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </CommandPalette.Item>
                )}
              </CommandPalette.Collection>
            </CommandPalette.Group>
          )}
        </CommandPalette.List>
      </CommandPalette.Popup>
    </CommandPalette.Root>
  );
}
