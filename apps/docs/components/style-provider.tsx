"use client";

import { useParams } from "next/navigation";
import { createContext, type ReactNode, use, useEffect, useSyncExternalStore } from "react";
import { defaultStyle, isStyleId, type StyleId } from "@/lib/styles";
import type { ThemeChoice } from "@/lib/theme";

type StyleContext = {
  style: StyleId;
  themeChoice: ThemeChoice;
  setThemeChoice: (choice: ThemeChoice) => void;
};

const Context = createContext<StyleContext | null>(null);

const subscribe = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme-choice"] });
  return () => observer.disconnect();
};

const readChoice = (): ThemeChoice => {
  const choice = document.documentElement.dataset.themeChoice;
  return choice === "light" || choice === "dark" ? choice : "system";
};

const withoutTransitions = (change: () => void) => {
  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.append(style);
  change();
  requestAnimationFrame(() => requestAnimationFrame(() => style.remove()));
};

export function StyleProvider({ children }: { children: ReactNode }) {
  const param = useParams<{ style?: string }>().style;
  const style = isStyleId(param) ? param : defaultStyle;

  useEffect(() => {
    document.cookie = `style=${style}; path=/; max-age=31536000; samesite=lax`;
  }, [style]);

  const themeChoice = useSyncExternalStore(subscribe, readChoice, () => "system" as const);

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

  return <Context value={{ style, themeChoice, setThemeChoice }}>{children}</Context>;
}

export function useStyle() {
  const context = use(Context);
  if (!context) throw new Error("useStyle must be used inside StyleProvider");
  return context;
}
