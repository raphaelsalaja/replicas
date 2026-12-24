"use client";

import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogContent } from "@ui-sdk/react/dialog";
import Link from "next/link";
import type { StyleId } from "@/lib/styles";
import { useCompared } from "./nav-link";
import { useStyle } from "./style-provider";

export type SearchItem = { value: string; label: string; style?: boolean; styles?: StyleId[] };
export type SearchGroup = { value: string; items: SearchItem[] };

type SearchProps = { groups: SearchGroup[]; open: boolean; onOpenChange: (open: boolean) => void };

export function Search({ groups, open, onOpenChange }: SearchProps) {
  const { style, setStyle } = useStyle();
  const compared = useCompared();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop className="search-backdrop" />
      <DialogContent className="search" aria-label="Search">
        <Command className="search-command">
          <CommandInput className="search-input" placeholder="Search components, foundations and styles" />
          <CommandEmpty className="search-empty">No results</CommandEmpty>
          <CommandList className="search-list">
            {groups.map((group) => (
              <CommandGroup key={group.value} className="search-group">
                <CommandGroupLabel className="search-group-label">{group.value}</CommandGroupLabel>
                {group.items.filter(({ styles }) => !styles || styles.includes(style)).map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    label={item.label}
                    className="search-item"
                    render={item.style ? undefined : <Link href={item.value} prefetch={false} />}
                    onSelect={() => {
                      if (item.style) setStyle(item.value as StyleId, compared && `/components/${compared}`);
                      onOpenChange(false);
                    }}
                  >
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
