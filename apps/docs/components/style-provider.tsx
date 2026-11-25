"use client";

import { createContext, type ReactNode, use, useSyncExternalStore } from "react";
import type { StyleId, Theme } from "@/lib/styles";
import type { ThemeChoice } from "@/lib/theme";
import { type View, viewKey } from "@/lib/view";

type StyleContext = {
  style: StyleId;
  theme: Theme;
  themeChoice: ThemeChoice;
  setThemeChoice: (choice: ThemeChoice) => void;
  view: View;
  setView: (view: View) => void;
};

const Context = createContext<StyleContext | null>(null);

const subscribe = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme", "data-theme-choice", "data-view"] });
  return () => observer.disconnect();
};

const readTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

const readChoice = (): ThemeChoice => {
  const choice = document.documentElement.dataset.themeChoice;
  return choice === "light" || choice === "dark" ? choice : "system";
};

const readView = (): View => (document.documentElement.dataset.view === "global" ? "global" : "base");

const withoutTransitions = (change: () => void) => {
  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.append(style);
  change();
  requestAnimationFrame(() => requestAnimationFrame(() => style.remove()));
};

export function StyleProvider({ style, children }: { style: StyleId; children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as const);
  const themeChoice = useSyncExternalStore(subscribe, readChoice, () => "system" as const);
  const view = useSyncExternalStore(subscribe, readView, () => "base" as const);

  const setThemeChoice = (choice: ThemeChoice) =>
    withoutTransitions(() => {
      const root = document.documentElement;
      if (choice === "system") {
        document.cookie = "theme=; path=/; max-age=0; samesite=lax";
        delete root.dataset.themeChoice;
        root.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        return;
      }
      document.cookie = `theme=${choice}; path=/; max-age=31536000; samesite=lax`;
      root.dataset.themeChoice = choice;
      root.dataset.theme = choice;
    });

  const setView = (next: View) =>
    withoutTransitions(() => {
      const root = document.documentElement;
      if (next === "global") {
        localStorage.setItem(viewKey, next);
        root.dataset.view = next;
        return;
      }
      localStorage.removeItem(viewKey);
      delete root.dataset.view;
    });

  return <Context value={{ style, theme, themeChoice, setThemeChoice, view, setView }}>{children}</Context>;
}

export function useStyle() {
  const context = use(Context);
  if (!context) throw new Error("useStyle must be used inside StyleProvider");
  return context;
}
