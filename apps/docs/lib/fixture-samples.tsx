"use client";

import { Button, Toggle, ToggleGroup, Tooltip } from "@replicas/ui";
import type { ReactNode } from "react";

export const fixtureSamples: Record<string, (props: Record<string, string>) => ReactNode | null> = {
  tooltip: ({ content = "Search", shortcut, side, variant = "ghost", children = "Search" }) => (
    <Tooltip content={content} shortcut={shortcut} side={side as "top" | "bottom" | "left" | "right" | undefined}>
      <Button variant={variant}>{children}</Button>
    </Tooltip>
  ),
  "toggle-group": ({ items = "List,Grid,Calendar", pressed, size = "medium", variant, multiple }) => {
    const labels = items.split(",");
    return (
      <ToggleGroup multiple={multiple === "true"} defaultValue={(pressed ?? labels[0]).split(",")} aria-label="Options">
        {labels.map((label) => (
          <Toggle key={label} value={label} size={size} variant={variant}>
            {label}
          </Toggle>
        ))}
      </ToggleGroup>
    );
  },
};
