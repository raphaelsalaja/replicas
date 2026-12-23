"use client";

import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { type StyleId, styledPath, styleIds, styles } from "@/lib/styles";
import { styleTiles } from "./style-tiles";
import type { ThemeChoice } from "@/lib/theme";
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpDownIcon } from "./icons";
import { useDocsPath } from "./nav-link";
import { useDemoState } from "./demo-state";
import { useStyle } from "./style-provider";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`data:image/svg+xml,${encodeURIComponent(styleTiles[id])}`} alt="" />;
}

export type StyleOption = { id: StyleId; note?: string };

const everyStyle: StyleOption[] = styleIds.map((id) => ({ id }));

// Switching replaces the page, so the control that did it takes focus back on the new one.
let returning: string | null = null;

function useReturnFocus<T extends HTMLElement>(control: string) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (returning !== control) return;
    returning = null;
    ref.current?.focus({ preventScroll: true });
  }, [control]);

  return ref;
}

type StyleMenuProps = { options?: StyleOption[]; control?: string; className?: string };

export function StyleMenu({ options = everyStyle, control = "menu", className = "style-picker" }: StyleMenuProps) {
  const { style } = useStyle();
  const path = useDocsPath();
  const ref = useReturnFocus<HTMLButtonElement>(control);

  return (
    <Menu>
      <MenuTrigger ref={ref} className={`docs-button ${className}`} aria-label={`Style: ${styles[style].name}`}>
        <StyleIcon id={style} />
        <span className="style-picker-value">{styles[style].name}</span>
        <ChevronUpDownIcon />
      </MenuTrigger>
      <MenuContent className="menu style-menu" sideOffset={6} align="start">
        {options.map(({ id, note }) => (
          <MenuItem
            key={id}
            className="menu-item"
            aria-current={id === style ? "true" : undefined}
            render={<Link href={styledPath(id, path)} replace scroll={false} />}
            onClick={() => {
              if (id !== style) returning = control;
            }}
          >
            <StyleIcon id={id} />
            {styles[id].name}
            {note && <span className="menu-item-note">{note}</span>}
            {id === style && <CheckIcon />}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  );
}

// The menu with arrows beside it, for flipping through styles.
export function StyleStepper({ options }: { options: StyleOption[] }) {
  const { style } = useStyle();
  const index = options.findIndex(({ id }) => id === style);
  const at = (offset: number) => options[(index + offset + options.length) % options.length].id;

  return (
    <div className="style-switch">
      {options.length > 1 && (
        <div className="style-steps">
          <StyleStep id={at(-1)} control="previous" />
          <StyleStep id={at(1)} control="next" />
        </div>
      )}
      <StyleMenu options={options} />
    </div>
  );
}

function StyleStep({ id, control }: { id: StyleId; control: "previous" | "next" }) {
  const path = useDocsPath();
  const ref = useReturnFocus<HTMLAnchorElement>(control);
  const label = `${control === "next" ? "Next" : "Previous"} Style: ${styles[id].name}`;

  return (
    <Link
      ref={ref}
      className="icon-button"
      href={styledPath(id, path)}
      replace
      scroll={false}
      aria-label={label}
      title={label}
      onClick={() => {
        returning = control;
      }}
    >
      {control === "next" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
    </Link>
  );
}

export function CurrentStyle() {
  const { style } = useStyle();

  return (
    <div className="nav-style">
      <StyleIcon id={style} />
      {styles[style].name}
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
