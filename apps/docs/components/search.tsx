"use client";

import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogContent, DialogTrigger } from "@ui-sdk/react/dialog";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/navigation";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import { SearchIcon } from "./icons";
import { useCompared } from "./nav-link";
import { useStyle } from "./style-provider";

type SearchGroup = { value: string; items: { value: string; label: string; style?: boolean }[] };

const toItem = ({ href, label }: NavItem) => ({ value: href, label });

export function Search({ components, foundations }: { components: NavItem[]; foundations: NavItem[] }) {
  const { setStyle } = useStyle();
  const compared = useCompared();
  const [open, setOpen] = useState(false);
  const groups: SearchGroup[] = [
    { value: "Components", items: components.map(toItem) },
    { value: "Foundations", items: foundations.map(toItem) },
    { value: "Styles", items: styleIds.map((id) => ({ value: id, label: `Switch to ${styles[id].name}`, style: true })) },
  ];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable]") && !target.closest(".search")) return;
      event.preventDefault();
      setOpen((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="tool" aria-label="Search" title="Search ⌘K">
        <SearchIcon />
      </DialogTrigger>
      <DialogBackdrop className="search-backdrop" />
      <DialogContent className="search" aria-label="Search">
        <Command className="search-command" filter="contains">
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
                    render={item.style ? undefined : <Link href={item.value} prefetch={false} />}
                    onSelect={() => {
                      if (item.style) setStyle(item.value as StyleId, compared && `/components/${compared}`);
                      setOpen(false);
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
