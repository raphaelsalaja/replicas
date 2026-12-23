"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SearchIcon } from "./icons";
import { Search, type SearchGroup } from "./search";

export function CanvasBar({ search }: { search: SearchGroup[] }) {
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
    <>
      <Link href="/" className="logo" translate="no">
        Replicas
      </Link>
      <button type="button" className="search-trigger" aria-label="Search" onClick={() => setSearching(true)}>
        <SearchIcon />
        <span>Search</span>
        <kbd>⌘K</kbd>
      </button>
      <Search groups={search} open={searching} onOpenChange={setSearching} />
    </>
  );
}
