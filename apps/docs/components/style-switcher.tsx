"use client";

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { useEffect, useRef, useState } from "react";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import { styleTiles } from "./style-tiles";
import type { ThemeChoice } from "@/lib/theme";
import type { NavItem } from "@/lib/navigation";
import { useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`data:image/svg+xml,${encodeURIComponent(styleTiles[id])}`} alt="" />;
}

// Switching replaces the page, so the grid takes focus back on the new one.
let switched = false;

// Apps that lack the component on show stay in place, dimmed, so the grid never moves.
export function StyleGrid({ components }: { components: NavItem[] }) {
  const { style, setStyle } = useStyle();
  const path = useDocsPath();
  const component = components.find(({ href }) => href === path);
  const lacks = (id: StyleId) => component?.styles?.includes(id) === false;
  const [pointed, setPointed] = useState<StyleId>();
  const shown = pointed ?? style;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (switched) ref.current?.querySelector<HTMLElement>("[aria-pressed=true], [aria-checked=true]")?.focus({ preventScroll: true });
    switched = false;
  }, []);

  return (
    <div className="control">
      <div className="style-grid-head" aria-hidden>
        <span className="control-label">Style</span>
        <span>
          {styles[shown].name}
          {lacks(shown) && ` has no ${component?.label}`}
        </span>
      </div>
      <ToggleGroup
        ref={ref}
        className="style-grid"
        aria-label="Style"
        value={[style]}
        onValueChange={(value: string[]) => {
          if (!value[0]) return;
          switched = true;
          setStyle(value[0] as StyleId);
        }}
        onPointerLeave={() => setPointed(undefined)}
        onBlur={() => setPointed(undefined)}
      >
        {styleIds.map((id) => (
          <Toggle
            key={id}
            className="style-grid-item"
            value={id}
            aria-label={lacks(id) ? `${styles[id].name}, no ${component?.label}` : styles[id].name}
            data-lacking={lacks(id) || undefined}
            onPointerEnter={() => setPointed(id)}
            onFocus={() => setPointed(id)}
          >
            <StyleIcon id={id} />
          </Toggle>
        ))}
      </ToggleGroup>
    </div>
  );
}

const choices: { value: ThemeChoice; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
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
      {choices.map(({ value, label }) => (
        <Toggle key={value} className="docs-toggle" data-choice={value} value={value}>
          {label}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
