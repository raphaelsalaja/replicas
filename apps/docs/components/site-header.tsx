"use client";

import Link from "next/link";
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { overview } from "@/lib/navigation-items";
import { CloseIcon, MenuIcon, SearchIcon } from "./icons";
import { revealCurrent, useDocsPath } from "./nav-link";
import { Search, type SearchGroup } from "./search";
import { ThemeSwitch } from "./style-switcher";

function Logo() {
  return (
    <Link href="/" className="logo" translate="no" aria-label="Replicas">
      Replicas
    </Link>
  );
}

type SiteHeaderProps = { search: SearchGroup[]; children: ReactNode };

export function SiteHeader({ search, children }: SiteHeaderProps) {
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const path = useDocsPath();

  useEffect(() => {
    if (path) sheet.current?.close();
  }, [path]);

  useEffect(() => {
    if (!menu) return;
    const frame = requestAnimationFrame(() => revealCurrent(sheet.current?.querySelector(".nav-sheet-body") ?? null));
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
      <header className="header">
        <div className="header-content">
          <Logo />
          <nav className="header-nav" aria-label="Overview">
            {overview.map(({ href, label }) => (
              <Link key={href} href={href} className="header-link" aria-current={path === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <button type="button" className="search-trigger" aria-label="Search" onClick={() => setSearching(true)}>
            <SearchIcon />
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            type="button"
            className="icon-button menu-trigger"
            aria-label="Open Menu"
            aria-expanded={menu}
            onClick={openMenu}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      <dialog ref={sheet} className="nav-sheet" aria-label="Menu" onClose={() => setMenu(false)} onClick={onSheetClick}>
        <div className="nav-sheet-panel">
          <div className="nav-sheet-header">
            <Logo />
            <button type="button" className="icon-button" aria-label="Close Menu" onClick={() => sheet.current?.close()}>
              <CloseIcon />
            </button>
          </div>
          {menu && (
            <nav className="nav-sheet-body" aria-label="Main Navigation">
              {children}
            </nav>
          )}
          <div className="nav-sheet-foot">
            <ThemeSwitch />
          </div>
        </div>
      </dialog>

      <Search groups={search} open={searching} onOpenChange={setSearching} />
    </>
  );
}
