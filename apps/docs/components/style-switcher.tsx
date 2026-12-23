"use client";

import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { useEffect, useRef, useState } from "react";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import { styleTiles } from "./style-tiles";
import type { ThemeChoice } from "@/lib/theme";
import { ChevronDownIcon } from "./icons";
import { useDemoState } from "./demo-state";
import { useStyle } from "./style-provider";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`data:image/svg+xml,${encodeURIComponent(styleTiles[id])}`} alt="" />;
}

export type StyleOption = { id: StyleId; note?: string };

const everyStyle: StyleOption[] = styleIds.map((id) => ({ id }));

// Switching replaces the page, so the menu or grid takes focus back on the new one.
let switched = false;

export function StyleMenu({ options = everyStyle, className = "style-picker" }: { options?: StyleOption[]; className?: string }) {
  const { style, setStyle } = useStyle();
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (switched) ref.current?.focus({ preventScroll: true });
    switched = false;
  }, []);

  return (
    <Menu>
      <MenuTrigger ref={ref} className={`docs-button ${className}`} aria-label={`Style: ${styles[style].name}`}>
        <StyleIcon id={style} />
        <span className="style-picker-value">{styles[style].name}</span>
        <ChevronDownIcon />
      </MenuTrigger>
      <MenuContent className="menu control-menu style-menu" sideOffset={6} align="start">
        {options.map(({ id, note }) => (
          <MenuItem
            key={id}
            className="menu-item"
            aria-current={id === style ? "true" : undefined}
            onClick={() => {
              switched = id !== style;
              setStyle(id);
            }}
          >
            <StyleIcon id={id} />
            {styles[id].name}
            {note && <span className="menu-item-note">{note}</span>}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  );
}

export function StyleGrid({ options }: { options: StyleOption[] }) {
  const { style, setStyle } = useStyle();
  const [pointed, setPointed] = useState<StyleId>();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (switched) ref.current?.querySelector<HTMLElement>("[aria-pressed=true], [aria-checked=true]")?.focus({ preventScroll: true });
    switched = false;
  }, []);

  return (
    <div className="control">
      <div className="style-grid-head" aria-hidden>
        <span className="control-label">Style</span>
        <span>{styles[pointed ?? style].name}</span>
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
        {options.map(({ id }) => (
          <Toggle
            key={id}
            className="style-grid-item"
            value={id}
            aria-label={styles[id].name}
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
  const { setTheme } = useDemoState();

  return (
    <ToggleGroup
      className="theme-switch"
      aria-label="Theme"
      value={[themeChoice]}
      onValueChange={(value: string[]) => {
        if (!value[0]) return;
        setThemeChoice(value[0] as ThemeChoice);
        setTheme(undefined);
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
