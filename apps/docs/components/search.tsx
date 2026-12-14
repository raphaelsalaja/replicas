"use client";

import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogContent } from "@ui-sdk/react/dialog";
import { useRouter } from "next/navigation";
import { useDocsPath } from "./nav-link";

export type SearchItem = { value: string; label: string; style?: boolean };
export type SearchGroup = { value: string; items: SearchItem[] };

type SearchProps = { groups: SearchGroup[]; open: boolean; onOpenChange: (open: boolean) => void };

export function Search({ groups, open, onOpenChange }: SearchProps) {
  const path = useDocsPath();
  const router = useRouter();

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
                {group.items.map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    label={item.label}
                    className="search-item"
                    render={item.style ? <a href={`/${item.value}${path}`} /> : <a href={item.value} />}
                    onSelect={() => (item.style ? window.location.assign(`/${item.value}${path}`) : router.push(item.value))}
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
