"use client";

import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { useId } from "react";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import { styleTiles } from "./style-tiles";
import type { ThemeChoice } from "@/lib/theme";
import { CheckIcon, ChevronUpDownIcon } from "./icons";
import { useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";

export function StyleIcon({ id }: { id: StyleId }) {
  return <img className="style-icon" src={`data:image/svg+xml,${encodeURIComponent(styleTiles[id])}`} alt="" />;
}

export const switchStyle = (id: StyleId, path: string) => {
  document.cookie = `style=${id}; path=/; max-age=31536000; samesite=lax`;
  const next = path || "/";
  if (window.location.pathname === next) window.location.reload();
  else window.location.assign(next);
};

export function StylePicker() {
  const { style } = useStyle();
  const path = useDocsPath();
  const id = useId();

  return (
    <div className="style-select">
      <span className="style-select-label" id={`${id}-label`}>
        Select your style
      </span>
      <Menu>
        <MenuTrigger className="docs-button style-picker" aria-labelledby={`${id}-label ${id}-value`}>
          <StyleIcon id={style} />
          <span className="style-picker-value" id={`${id}-value`}>
            {styles[style].name}
          </span>
          <ChevronUpDownIcon />
        </MenuTrigger>
        <MenuContent className="menu style-menu" sideOffset={6} align="start">
          {styleIds.map((option) => (
            <MenuItem
              key={option}
              className="menu-item"
              aria-current={option === style ? "true" : undefined}
              onClick={() => option !== style && switchStyle(option, path)}
            >
              <StyleIcon id={option} />
              {styles[option].name}
              {option === style && <CheckIcon />}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  );
}

export function OtherStyles({ ids = styleIds }: { ids?: StyleId[] }) {
  const { style } = useStyle();
  const path = useDocsPath();

  return (
    <div className="other-styles">
      <span className="other-styles-title">Available in other styles</span>
      <div className="other-styles-grid">
        {ids.map((id) => (
          <a
            key={id}
            href={`/${id}${path === "/" ? "" : path}`}
            className="other-style"
            title={styles[id].name}
            aria-label={styles[id].name}
            aria-current={id === style ? "true" : undefined}
          >
            <StyleIcon id={id} />
          </a>
        ))}
      </div>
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
