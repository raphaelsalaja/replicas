"use client";

import { createContext, type ReactNode, use, useState } from "react";
import type { Theme } from "@/lib/styles";

export type Settings = Record<string, string | boolean>;

type DemoState = {
  theme?: Theme;
  setTheme: (theme: Theme | undefined) => void;
  settings: Record<string, Settings>;
  change: (slug: string, name: string, value: string | boolean) => void;
};

const Context = createContext<DemoState>({ setTheme: () => {}, settings: {}, change: () => {} });

// Lives above the pages, so what someone set up in a demo is still there after they switch style.
export function DemoStateProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>();
  const [settings, setSettings] = useState<Record<string, Settings>>({});
  const change: DemoState["change"] = (slug, name, value) =>
    setSettings((all) => ({ ...all, [slug]: { ...all[slug], [name]: value } }));

  return <Context value={{ theme, setTheme, settings, change }}>{children}</Context>;
}

export const useDemoState = () => use(Context);
