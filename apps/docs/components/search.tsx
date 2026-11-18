"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { useDocsPath } from "./nav-link";

export type SearchItem = { value: string; label: string; style?: boolean };
export type SearchGroup = { value: string; items: SearchItem[] };

type SearchProps = { groups: SearchGroup[]; open: boolean; onOpenChange: (open: boolean) => void };

export function Search({ groups, open, onOpenChange }: SearchProps) {
  const path = useDocsPath();
  const close = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="search-backdrop" />
        <Dialog.Popup className="search" aria-label="Search">
          <Autocomplete.Root items={groups} open inline autoHighlight="always" keepHighlight>
            <Autocomplete.Input className="search-input" placeholder="Search components, foundations and styles" />
            <Autocomplete.Empty className="search-empty">No results</Autocomplete.Empty>
            <Autocomplete.List className="search-list">
              {(group: SearchGroup) => (
                <Autocomplete.Group key={group.value} items={group.items} className="search-group">
                  <Autocomplete.GroupLabel className="search-group-label">{group.value}</Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(item: SearchItem) => (
                      <Autocomplete.Item
                        key={item.value}
                        value={item}
                        className="search-item"
                        render={item.style ? <a href={`/${item.value}${path}`} /> : <Link href={item.value} />}
                        onClick={close}
                      >
                        {item.label}
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.List>
          </Autocomplete.Root>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
