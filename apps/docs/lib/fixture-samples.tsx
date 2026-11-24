"use client";

import { Button, Card, Input, Select, Settings, SettingsLayout, Switch, Toggle, ToggleGroup, Tooltip } from "@replicas/ui";
import { type ReactNode, useId } from "react";
import { samples } from "./samples";

type Control =
  | { type: "input"; value?: string; placeholder?: string }
  | { type: "select"; value: string; options?: string[] }
  | { type: "switch"; on?: boolean }
  | { type: "button"; label: string; variant?: string }
  | { type: "text"; value: string };
type Row = { label: string; hint?: string; control?: Control };
type Section = {
  title?: string;
  description?: string;
  variant?: string;
  rows: Row[];
  footer?: { hint?: string; button?: string };
};
type SettingsSpec = { width?: number; sections: Section[] };
type LayoutSpec = SettingsSpec & {
  height?: number;
  title?: string;
  description?: string;
  nav: { label?: string; items: { label: string; active?: boolean }[] }[];
};
type CardSpec = { width?: number; title?: string; description?: string; content?: string; footer?: string };

function SettingsControl({ control, labelId, inputId }: { control: Control; labelId: string; inputId: string }) {
  switch (control.type) {
    case "input":
      return <Input id={inputId} defaultValue={control.value} placeholder={control.placeholder} />;
    case "select": {
      const items = (control.options ?? [control.value]).map((label) => ({ value: label, label }));
      return (
        <Select.Root items={items} defaultValue={control.value}>
          <Select.Trigger aria-labelledby={labelId}>
            <Select.Value />
          </Select.Trigger>
          <Select.Popup>
            {items.map((item) => (
              <Select.Item key={item.value} value={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
      );
    }
    case "switch":
      return <Switch defaultChecked={control.on} aria-labelledby={labelId} />;
    case "button":
      return <Button variant={control.variant}>{control.label}</Button>;
    case "text":
      return <span>{control.value}</span>;
  }
}

function SettingsRow({ row }: { row: Row }) {
  const id = useId();
  const labelId = `${id}-label`;
  const inputId = `${id}-input`;
  return (
    <Settings.Row>
      <Settings.Text>
        <Settings.Label id={labelId} htmlFor={row.control?.type === "input" ? inputId : undefined}>
          {row.label}
        </Settings.Label>
        {row.hint ? <Settings.Hint>{row.hint}</Settings.Hint> : null}
      </Settings.Text>
      {row.control ? (
        <Settings.Control>
          <SettingsControl control={row.control} labelId={labelId} inputId={inputId} />
        </Settings.Control>
      ) : null}
    </Settings.Row>
  );
}

function SettingsList({ spec }: { spec: SettingsSpec }) {
  return (
    <Settings.Root style={spec.width ? { width: spec.width } : undefined}>
      {spec.sections.map((section, index) => (
        <Settings.Section key={`${section.title ?? "section"}-${index}`}>
          {section.title || section.description ? (
            <Settings.Header>
              {section.title ? <Settings.Title>{section.title}</Settings.Title> : null}
              {section.description ? <Settings.Description>{section.description}</Settings.Description> : null}
            </Settings.Header>
          ) : null}
          <Settings.Group variant={section.variant}>
            {section.rows.map((row) => (
              <SettingsRow key={row.label} row={row} />
            ))}
            {section.footer ? (
              <Settings.Footer>
                <Settings.Hint>{section.footer.hint}</Settings.Hint>
                {section.footer.button ? <Button variant="primary">{section.footer.button}</Button> : null}
              </Settings.Footer>
            ) : null}
          </Settings.Group>
        </Settings.Section>
      ))}
    </Settings.Root>
  );
}

const read = <T,>(props: Record<string, string>): T | null => {
  if (!props.spec) return null;
  try {
    return JSON.parse(props.spec) as T;
  } catch {
    return null;
  }
};

export const fixtureSamples: Record<string, (props: Record<string, string>) => ReactNode | null> = {
  settings: (props) => {
    const spec = read<SettingsSpec>(props);
    return spec ? <SettingsList spec={spec} /> : null;
  },
  "settings-layout": (props) => {
    const spec = read<LayoutSpec>(props);
    if (!spec) return null;
    return (
      <SettingsLayout.Root style={{ width: "100%", height: spec.height ?? 560 }}>
        <SettingsLayout.Nav>
          {spec.nav.map((group, index) => (
            <SettingsLayout.NavGroup key={`${group.label ?? "group"}-${index}`}>
              {group.label ? <SettingsLayout.NavLabel>{group.label}</SettingsLayout.NavLabel> : null}
              {group.items.map((item) => (
                <SettingsLayout.NavItem key={item.label} href="#fixture" active={item.active} onClick={(event) => event.preventDefault()}>
                  {item.label}
                </SettingsLayout.NavItem>
              ))}
            </SettingsLayout.NavGroup>
          ))}
        </SettingsLayout.Nav>
        <SettingsLayout.Content>
          {spec.title || spec.description ? (
            <SettingsLayout.Header>
              {spec.title ? <SettingsLayout.Title>{spec.title}</SettingsLayout.Title> : null}
              {spec.description ? <SettingsLayout.Description>{spec.description}</SettingsLayout.Description> : null}
            </SettingsLayout.Header>
          ) : null}
          {spec.sections.length ? <SettingsList spec={{ sections: spec.sections }} /> : null}
        </SettingsLayout.Content>
      </SettingsLayout.Root>
    );
  },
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
