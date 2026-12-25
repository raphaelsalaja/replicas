"use client";

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { useRouter } from "next/navigation";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import tiles from "./style-tiles.svg";
import type { ThemeChoice } from "@/lib/theme";
import type { NavItem } from "@/lib/navigation";
import { AllIcon, DarkIcon, LightIcon, SystemIcon } from "./icons";
import { revealRow, useCompared, useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`${tiles.src}#${id}`} alt="" />;
}

const all = "all";

// Switching replaces the page. The new list takes back how far it was scrolled, and the focus if it did the switching.
let scrolled = 0;
let refocus = false;

// Each app is a page, as in Figma.
export function Pages({ components }: { components: NavItem[] }) {
  const { style, setStyle } = useStyle();
  const router = useRouter();
  const path = useDocsPath();
  const compared = useCompared();
  const component = components.find(({ href }) => href === (compared ? `/components/${compared}` : path));
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    const row = list.querySelector<HTMLElement>("[data-pressed]");
    list.scrollTop = scrolled;
    // The row is out of view only when something else switched. All Apps is the first row, so showing it would send the
    // list back to the top.
    if (refocus) row?.focus({ preventScroll: true });
    else if (!compared) revealRow(row);
    refocus = false;
    return () => {
      scrolled = list.scrollTop;
    };
  }, []);

  return (
    <section className="side-section" aria-labelledby="pages">
      <h2 id="pages">Pages</h2>
      <ToggleGroup
        ref={ref}
        className="side-list page-list"
        orientation="vertical"
        aria-labelledby="pages"
        value={[compared ? all : style]}
        onValueChange={(value: string[]) => {
          if (!value[0]) return;
          refocus = true;
          if (value[0] === all) router.push(`/all/${component?.href.split("/").pop() ?? "button"}`);
          else setStyle(value[0] as StyleId, compared && component?.href);
        }}
      >
        <Toggle className="side-row" value={all} aria-label="All Apps" title="Compare one component in every app">
          <AllIcon />
          <span>All Apps</span>
        </Toggle>
        {styleIds.map((id) => (
          <Toggle key={id} className="side-row" value={id} aria-label={styles[id].name}>
            <StyleIcon id={id} />
            <span>{styles[id].name}</span>
          </Toggle>
        ))}
      </ToggleGroup>
    </section>
  );
}

const choices: { value: ThemeChoice; label: string; icon: ReactNode }[] = [
  { value: "system", label: "System Theme", icon: <SystemIcon /> },
  { value: "light", label: "Light Theme", icon: <LightIcon /> },
  { value: "dark", label: "Dark Theme", icon: <DarkIcon /> },
];

export function ThemeSwitch() {
  const { themeChoice, setThemeChoice } = useStyle();

  return (
    <ToggleGroup
      className="theme-switch"
      aria-label="Theme"
      value={[themeChoice]}
      onValueChange={(value: string[]) => {
        if (value[0]) setThemeChoice(value[0] as ThemeChoice);
      }}
    >
      {choices.map(({ value, label, icon }) => (
        <Toggle key={value} className="theme-choice" data-choice={value} value={value} aria-label={label} title={label}>
          {icon}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
