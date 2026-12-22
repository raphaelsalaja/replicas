"use client";

import { Button, Card, Toggle, ToggleGroup, Tooltip } from "@replicas/ui";
import type { ReactNode } from "react";
import { samples } from "./samples";
type CardSpec = { width?: number; title?: string; description?: string; content?: string; footer?: string };

const read = <T,>(props: Record<string, string>): T | null => {
  if (!props.spec) return null;
  try {
    return JSON.parse(props.spec) as T;
  } catch {
    return null;
  }
};

export const fixtureSamples: Record<string, (props: Record<string, string>) => ReactNode | null> = {
  card: (props) => {
    const spec = read<CardSpec>(props);
    if (!spec) return null;
    return (
      <Card.Root style={{ width: spec.width ?? 320 }}>
        {spec.title || spec.description ? (
          <Card.Header>
            {spec.title ? <Card.Title>{spec.title}</Card.Title> : null}
            {spec.description ? <Card.Description>{spec.description}</Card.Description> : null}
          </Card.Header>
        ) : null}
        {spec.content ? <Card.Content>{spec.content}</Card.Content> : null}
        {spec.footer ? (
          <Card.Footer>
            <Button>{spec.footer}</Button>
          </Card.Footer>
        ) : null}
      </Card.Root>
    );
  },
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
  "data-table": (props) => samples["data-table"].render(props),
};
