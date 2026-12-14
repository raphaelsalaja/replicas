"use client";

import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { Toggle, ToggleGroup } from "@replicas/ui";
import { useId } from "react";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import { styleTiles } from "./style-tiles";
import type { ThemeChoice } from "@/lib/theme";
import { CheckIcon, ChevronUpDownIcon } from "./icons";
import { useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";

// An image, so the selected style's button and menu rules for svg icons never reach into the tile.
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
        <MenuTrigger className="ui-button docs-button style-picker" data-variant="secondary" data-size="medium" aria-labelledby={`${id}-label ${id}-value`}>
          <StyleIcon id={style} />
          <span className="style-picker-value" id={`${id}-value`}>
            {styles[style].name}
          </span>
          <ChevronUpDownIcon />
        </MenuTrigger>
        <MenuContent className="ui-menu-popup menu style-menu" sideOffset={6} align="start">
          {styleIds.map((option) => (
            <MenuItem
              key={option}
              className="ui-menu-item menu-item"
              aria-current={option === style ? "true" : undefined}
              onClick={() => option !== style && switchStyle(option, path)}
            >
              <StyleIcon id={option} />
              <span className="ui-menu-label menu-item-label">{styles[option].name}</span>
              {option === style && <CheckIcon />}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  );
}

export function OtherStyles() {
  const { style } = useStyle();
  const path = useDocsPath();

  return (
    <div className="other-styles">
      <span className="other-styles-title">Available in other styles</span>
      <div className="other-styles-grid">
        {styleIds.map((id) => (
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
        <Toggle key={value} size="small" value={value}>
          {label}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
