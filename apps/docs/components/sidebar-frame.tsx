"use client";

import Link from "next/link";
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { styledPath } from "@/lib/styles";
import { CloseIcon, MenuIcon, SearchIcon } from "./icons";
import { revealCurrent, useDocsPath } from "./nav-link";
import { Search, type SearchGroup } from "./search";
import { useStyle } from "./style-provider";
import { CurrentStyle, ThemeSwitch } from "./style-switcher";

function Logo() {
  const { style } = useStyle();

  return (
    <Link href={styledPath(style, "/")} className="logo" translate="no" aria-label="Replicas">
      Replicas
    </Link>
  );
}

type SidebarFrameProps = { search: SearchGroup[]; primary: ReactNode; children: ReactNode };

function Preferences() {
  return (
    <div className="sidebar-settings">
      <div className="nav-heading">Preferences</div>
      <ThemeSwitch />
    </div>
  );
}

export function SidebarFrame({ search, primary, children }: SidebarFrameProps) {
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
        <button type="button" className="icon-button" aria-label="Open Menu" aria-expanded={menu} onClick={openMenu}>
          <MenuIcon />
        </button>
        <Logo />
        <button type="button" className="icon-button" aria-label="Search" onClick={() => setSearching(true)}>
          <SearchIcon />
        </button>
      </header>

      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <Logo />
          </div>
          <button type="button" className="docs-button search-trigger" onClick={() => setSearching(true)}>
            <SearchIcon />
            Search documentation
            <kbd className="docs-kbd">⌘K</kbd>
          </button>
          <nav aria-label="Overview">{primary}</nav>
        </div>
        <nav className="sidebar-scroll" aria-label="Main navigation">
          <CurrentStyle />
          {children}
          <Preferences />
        </nav>
      </aside>

      <dialog ref={sheet} className="nav-sheet" aria-label="Menu" onClose={() => setMenu(false)} onClick={onSheetClick}>
        <div className="nav-sheet-panel">
          <div className="nav-sheet-header">
            <Logo />
            <button type="button" className="icon-button" aria-label="Close Menu" onClick={() => sheet.current?.close()}>
              <CloseIcon />
            </button>
          </div>
          {menu && (
            <nav className="nav-sheet-body" aria-label="Main navigation">
              {primary}
              <CurrentStyle />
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
