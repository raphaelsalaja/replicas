"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileIcon, SearchIcon } from "./icons";
import { Search, type SearchGroup } from "./search";

type RailProps = { search: SearchGroup[]; open: boolean; onOpenChange: (open: boolean) => void };

// Stays put when the pages and layers beside it are hidden.
export function Rail({ search, open, onOpenChange }: RailProps) {
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable]") && !target.closest(".search")) return;
      event.preventDefault();
      setSearching((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="rail">
      <Link href="/" className="logo" aria-label="Replicas" translate="no">
        <span aria-hidden>Replicas</span>
      </Link>
      <button
        type="button"
        className="tool rail-file"
        aria-label="Pages and Layers"
        aria-pressed={open}
        title={open ? "Hide Pages and Layers" : "Show Pages and Layers"}
        onClick={() => onOpenChange(!open)}
      >
        <FileIcon />
      </button>
      <button type="button" className="tool" aria-label="Search" title="Search ⌘K" onClick={() => setSearching(true)}>
        <SearchIcon />
      </button>
      <Search groups={search} open={searching} onOpenChange={setSearching} />
    </div>
  );
}
