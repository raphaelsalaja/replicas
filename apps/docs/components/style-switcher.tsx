"use client";

import { Menu } from "@base-ui/react/menu";
import { Switch } from "@base-ui/react/switch";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import type { ThemeChoice } from "@/lib/theme";
import { CheckIcon, ChevronDownIcon } from "./icons";
import { useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";

const host = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

export function StylePicker() {
  const { style } = useStyle();
  const path = useDocsPath();

  const choose = (id: StyleId) => {
    if (id === style) return;
    document.cookie = `style=${id}; path=/; max-age=31536000; samesite=lax`;
    const next = path || "/";
    if (window.location.pathname === next) window.location.reload();
    else window.location.assign(next);
  };

  return (
    <Menu.Root>
      <Menu.Trigger className="style-picker">
        <span className="style-picker-label">Style</span>
        <span className="style-picker-value">{styles[style].name}</span>
        <ChevronDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="menu-positioner" sideOffset={6} align="start" collisionPadding={8}>
          <Menu.Popup className="menu style-menu">
            {styleIds.map((id) => (
              <Menu.Item
                key={id}
                className="menu-item"
                aria-current={id === style ? "true" : undefined}
                onClick={() => choose(id)}
              >
                <span className="menu-item-label">{styles[id].name}</span>
                <span className="menu-item-hint">{host(styles[id].url)}</span>
                {id === style && <CheckIcon />}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

const choices: { value: ThemeChoice; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export function GlobalViewSwitch() {
  const { view, setView } = useStyle();

  return (
    <label className="view-switch">
      <Switch.Root
        className="view-switch-track"
        checked={view === "global"}
        onCheckedChange={(checked) => setView(checked ? "global" : "base")}
      >
        <Switch.Thumb className="view-switch-thumb" />
      </Switch.Root>
      Global View
    </label>
  );
}

export function ThemeSwitch() {
  const { themeChoice, setThemeChoice } = useStyle();

  return (
    <div className="theme-switch" role="group" aria-label="Theme">
      {choices.map(({ value, label }) => (
        <button key={value} type="button" aria-pressed={themeChoice === value} onClick={() => setThemeChoice(value)}>
          {label}
        </button>
      ))}
    </div>
  );
}
