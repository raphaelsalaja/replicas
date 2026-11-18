"use client";

import Link from "next/link";
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { revealCurrent, useDocsPath } from "./nav-link";
import { Search, type SearchGroup } from "./search";

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SidebarFrame({ search, children }: { search: SearchGroup[]; children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const path = useDocsPath();

  useEffect(() => {
    if (path) sheet.current?.close();
  }, [path]);

  useEffect(() => {
    if (!menu) return;
    const frame = requestAnimationFrame(() => revealCurrent(sheet.current));
    return () => cancelAnimationFrame(frame);
  }, [menu]);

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

  const openMenu = () => {
    setMenu(true);
    sheet.current?.showModal();
  };

  const onSheetClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  return (
    <>
      <header className="topbar">
        <Link href="/" className="logo">
          Replicas
        </Link>
        <div className="topbar-actions">
          <button type="button" className="icon-button" aria-label="Search" onClick={() => setSearching(true)}>
            <SearchIcon />
          </button>
          <button type="button" className="icon-button" aria-label="Open Menu" aria-expanded={menu} onClick={openMenu}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M2.5 5.5H13.5M2.5 10.5H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <nav className="sidebar" aria-label="Main navigation">
        <Link href="/" className="logo">
          Replicas
        </Link>
        <button type="button" className="search-trigger" onClick={() => setSearching(true)}>
          <SearchIcon />
          <span>Search</span>
          <kbd>⌘K</kbd>
        </button>
        {children}
      </nav>

      <dialog ref={sheet} className="nav-sheet" aria-label="Menu" onClose={() => setMenu(false)} onClick={onSheetClick}>
        <div className="nav-sheet-panel">
          <div className="nav-sheet-header">
            <Link href="/" className="logo">
              Replicas
            </Link>
            <button type="button" className="icon-button" aria-label="Close Menu" onClick={() => sheet.current?.close()}>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          {menu && <div className="nav-sheet-body">{children}</div>}
        </div>
      </dialog>

      <Search groups={search} open={searching} onOpenChange={setSearching} />
    </>
  );
}
