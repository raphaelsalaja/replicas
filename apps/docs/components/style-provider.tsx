"use client";

import { useParams, useRouter } from "next/navigation";
import { createContext, type ReactNode, use, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { defaultStyle, isStyleId, type StyleId } from "@/lib/styles";
import type { ThemeChoice } from "@/lib/theme";

type StyleContext = {
  style: StyleId;
  // Goes to a page of that style as well, when it is given one.
  setStyle: (style: StyleId, href?: string) => void;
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

const subscribeTheme = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

export const useTheme = () =>
  useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme,
    () => undefined,
  );

export function StyleProvider({ children }: { children: ReactNode }) {
  const param = useParams<{ style?: string }>().style;
  const style = isStyleId(param) ? param : defaultStyle;

  const router = useRouter();
  const scroll = useRef<number>(undefined);

  // The address is the same in every style, so the server reads the cookie and the page is fetched again.
  const setStyle = (next: StyleId, href?: string) => {
    if (next === style && !href) return;
    document.cookie = `style=${next}; path=/; max-age=31536000; samesite=lax`;
    scroll.current = window.scrollY;
    if (href) router.push(href);
    router.refresh();
  };

  // Next scrolls to the top because it sees a new page. This runs after that and before the browser paints.
  useLayoutEffect(() => {
    if (style && scroll.current !== undefined) window.scrollTo({ top: scroll.current, behavior: "instant" });
    scroll.current = undefined;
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

  return <Context value={{ style, setStyle, themeChoice, setThemeChoice }}>{children}</Context>;
}

export function useStyle() {
  const context = use(Context);
  if (!context) throw new Error("useStyle must be used inside StyleProvider");
  return context;
}
