"use client";

import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogContent } from "@ui-sdk/react/dialog";
import { useRouter } from "next/navigation";
import type { StyleId } from "@/lib/styles";
import { componentHref, isAppPage, useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";

export type SearchItem = { label: string } & (
  | { kind: "component"; value: string; ids: StyleId[] }
  | { kind: "app"; value: StyleId }
  | { kind: "page"; value: string }
);
export type SearchGroup = { value: string; items: SearchItem[] };

type SearchProps = { groups: SearchGroup[]; open: boolean; onOpenChange: (open: boolean) => void };

export function Search({ groups, open, onOpenChange }: SearchProps) {
  const path = useDocsPath();
  const { style } = useStyle();
  const router = useRouter();

  const hrefOf = (item: SearchItem) => {
    if (item.kind === "component") return componentHref(path, item.value, item.ids.includes(style));
    if (item.kind === "app") return `/${item.value}${isAppPage(path) ? path : "/components/button"}`;
    return item.value;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop className="search-backdrop" />
      <DialogContent className="search" aria-label="Search">
        <Command className="search-command">
          <CommandInput className="search-input" placeholder="Search components, apps and foundations" />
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
                    render={<a href={hrefOf(item)} />}
                    onSelect={() => (item.kind === "app" ? window.location.assign(hrefOf(item)) : router.push(hrefOf(item)))}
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
