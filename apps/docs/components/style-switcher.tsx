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
import { useStyle } from "./style-provider";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`data:image/svg+xml,${encodeURIComponent(styleTiles[id])}`} alt="" />;
}

export type StyleOption = { id: StyleId; note?: string };

const everyStyle: StyleOption[] = styleIds.map((id) => ({ id }));

// Switching replaces the page, so the control that did it takes focus back on the new one.
let returning: string | null = null;

function useReturnFocus() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (returning) ref.current?.querySelector<HTMLElement>(`[data-control="${returning}"]`)?.focus({ preventScroll: true });
    returning = null;
  }, []);

  return ref;
}

export function StylePicker({ options = everyStyle, steps }: { options?: StyleOption[]; steps?: boolean }) {
  const { style } = useStyle();
  const path = useDocsPath();
  const ref = useReturnFocus();
  const index = options.findIndex(({ id }) => id === style);
  const at = (offset: number) => options[(index + offset + options.length) % options.length].id;

  return (
    <div className="style-switch" ref={ref}>
      {steps && options.length > 1 && (
        <div className="style-steps">
          <StyleStep id={at(-1)} control="previous" />
          <StyleStep id={at(1)} control="next" />
        </div>
      )}
      <Menu>
        <MenuTrigger className="docs-button style-picker" data-control="picker" aria-label={`Style: ${styles[style].name}`}>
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
                if (id !== style) returning = "picker";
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
    </div>
  );
}

function StyleStep({ id, control }: { id: StyleId; control: "previous" | "next" }) {
  const path = useDocsPath();
  const label = `${control === "next" ? "Next" : "Previous"} Style: ${styles[id].name}`;

  return (
    <Link
      className="icon-button"
      href={styledPath(id, path)}
      replace
      scroll={false}
      data-control={control}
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

  return (
    <ToggleGroup
      className="theme-switch"
      aria-label="Theme"
      value={[themeChoice]}
      onValueChange={(value: string[]) => value[0] && setThemeChoice(value[0] as ThemeChoice)}
    >
      {choices.map(({ value, label }) => (
        <Toggle key={value} className="docs-toggle" data-choice={value} value={value}>
          {label}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
