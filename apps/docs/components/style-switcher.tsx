"use client";

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { useRouter } from "next/navigation";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import { styleTiles } from "./style-tiles";
import type { ThemeChoice } from "@/lib/theme";
import type { NavItem } from "@/lib/navigation";
import { AllIcon, DarkIcon, LightIcon, SystemIcon } from "./icons";
import { revealRow, useCompared, useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`data:image/svg+xml,${encodeURIComponent(styleTiles[id])}`} alt="" />;
}

const all = "all";

// Switching replaces the page. The new list takes back the focus and how far it was scrolled.
let switched: number | undefined;

// Each app is a page, as in Figma. One that lacks the component on show stays in place, dimmed.
export function Pages({ components }: { components: NavItem[] }) {
  const { style, setStyle } = useStyle();
  const router = useRouter();
  const path = useDocsPath();
  const compared = useCompared();
  const component = components.find(({ href }) => href === (compared ? `/components/${compared}` : path));
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    const row = list?.querySelector<HTMLElement>("[data-pressed]");
    if (list && switched !== undefined) {
      list.scrollTop = switched;
      row?.focus({ preventScroll: true });
    }
    switched = undefined;
    revealRow(row);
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
          switched = ref.current?.scrollTop;
          if (value[0] === all) router.push(`/all/${component?.href.split("/").pop() ?? "button"}`);
          else setStyle(value[0] as StyleId, compared && component?.href);
        }}
      >
        <Toggle className="side-row" value={all} aria-label="All Apps" title="Compare one component in every app">
          <AllIcon />
          <span>All Apps</span>
        </Toggle>
        {styleIds.map((id) => {
          const lacks = component?.styles?.includes(id) === false;
          const { name } = styles[id];
          return (
            <Toggle
              key={id}
              className="side-row"
              value={id}
              aria-label={lacks ? `${name}, no ${component?.label}` : name}
              title={lacks ? `${name} has no ${component?.label}` : undefined}
              data-lacking={lacks || undefined}
            >
              <StyleIcon id={id} />
              <span>{name}</span>
            </Toggle>
          );
        })}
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
