"use client";

import { styles, type StyleId } from "@/lib/styles";
import { useStyle } from "./style-provider";

export function StyleSwitcher() {
  const { style, theme, setStyle, setTheme } = useStyle();

  return (
    <div className="switcher">
      <label className="switcher-field">
        <span className="switcher-label">Style</span>
        <select value={style} onChange={(event) => setStyle(event.target.value as StyleId)}>
          {Object.entries(styles).map(([id, { name }]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <div className="switcher-theme" role="group" aria-label="Theme">
        {(["light", "dark"] as const).map((value) => (
          <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}>
            {value === "light" ? "Light" : "Dark"}
          </button>
        ))}
      </div>
    </div>
  );
}
