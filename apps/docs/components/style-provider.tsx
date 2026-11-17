"use client";

import { createContext, use, useState, type ReactNode } from "react";
import type { StyleId, Theme } from "@/lib/styles";

type StyleContext = {
  style: StyleId;
  theme: Theme;
  setStyle: (style: StyleId) => void;
  setTheme: (theme: Theme) => void;
};

const Context = createContext<StyleContext | null>(null);

function persist(key: "style" | "theme", value: string) {
  document.documentElement.dataset[key] = value;
  document.cookie = `${key}=${value}; path=/; max-age=31536000; samesite=lax`;
}

export function StyleProvider({
  initialStyle,
  initialTheme,
  children,
}: {
  initialStyle: StyleId;
  initialTheme: Theme;
  children: ReactNode;
}) {
  const [style, setStyleState] = useState(initialStyle);
  const [theme, setThemeState] = useState(initialTheme);

  const setStyle = (next: StyleId) => {
    persist("style", next);
    setStyleState(next);
  };

  const setTheme = (next: Theme) => {
    persist("theme", next);
    setThemeState(next);
  };

  return <Context value={{ style, theme, setStyle, setTheme }}>{children}</Context>;
}

export function useStyle() {
  const context = use(Context);
  if (!context) throw new Error("useStyle must be used inside StyleProvider");
  return context;
}
