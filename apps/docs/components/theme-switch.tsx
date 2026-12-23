"use client";

import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import type { ThemeChoice } from "@/lib/theme";
import { useStyle } from "./style-provider";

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
