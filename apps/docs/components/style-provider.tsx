"use client";

import { createContext, type ReactNode, use, useSyncExternalStore } from "react";
import type { StyleId, Theme } from "@/lib/styles";

type StyleContext = {
  style: StyleId;
  theme: Theme;
  setStyle: (style: StyleId) => void;
  setTheme: (theme: Theme) => void;
};

const Context = createContext<StyleContext | null>(null);

const persist = (key: "style" | "theme", value: string) => {
  document.cookie = `${key}=${value}; path=/; max-age=31536000; samesite=lax`;
};

const subscribe = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

const readTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function StyleProvider({ style, children }: { style: StyleId; children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as const);

  const setStyle = (next: StyleId) => {
    if (next === style) return;
    persist("style", next);
    window.location.reload();
  };

  const setTheme = (next: Theme) => {
    persist("theme", next);
    document.documentElement.dataset.theme = next;
  };

  return <Context value={{ style, theme, setStyle, setTheme }}>{children}</Context>;
}

export function useStyle() {
  const context = use(Context);
  if (!context) throw new Error("useStyle must be used inside StyleProvider");
  return context;
}
