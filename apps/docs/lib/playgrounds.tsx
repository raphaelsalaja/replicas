"use client";

import { Button } from "@replicas/ui";
import type { ReactNode } from "react";
import type { Settings } from "@/components/demo-state";
import { axes } from "./manifests";
import type { StyleId } from "./styles";

type Text = { name: string; title: string; value: string };
type Flag = { name: string; title: string };
type Playground = {
  text: Text[];
  flags: Flag[];
  render: (settings: Settings) => ReactNode;
  code: (settings: Settings) => string;
};

export const plus = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden>
    <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Some styles have variants and sizes shaped for an icon alone.
export const isSquare = (...values: unknown[]) => values.some((value) => /^(icon|circle)/.test(String(value)));

const attributes = (props: Settings) =>
  Object.entries(props)
    .filter(([, value]) => value !== false)
    .map(([name, value]) => (value === true ? ` ${name}` : ` ${name}=${JSON.stringify(value)}`))
    .join("");

const buttonParts = ({ label, icon, iconOnly, ...props }: Settings) => {
  const alone = iconOnly === true || isSquare(props.variant, props.size);
  return { label: String(label), icon: icon === true || alone, alone, props: { ...props, iconOnly: iconOnly === true } };
};

export const playgrounds: Record<string, Playground> = {
  button: {
    text: [{ name: "label", title: "Label", value: "Save changes" }],
    flags: [
      { name: "icon", title: "Icon" },
      { name: "iconOnly", title: "Icon Only" },
      { name: "loading", title: "Loading" },
      { name: "disabled", title: "Disabled" },
    ],
    render: (settings) => {
      const { label, icon, alone, props } = buttonParts(settings);
      return (
        <Button {...props} aria-label={alone ? label : undefined}>
          {icon && plus}
          {!alone && label}
        </Button>
      );
    },
    code: (settings) => {
      const { label, icon, alone, props } = buttonParts(settings);
      const children = [icon && "<PlusIcon />", !alone && label].filter(Boolean).join(" ");
      return `<Button${attributes({ ...props, "aria-label": alone && label })}>${children}</Button>`;
    },
  },
};

const usual: Record<string, string[]> = {
  variant: ["primary"],
  size: ["medium", "md", "default", "regular", "base"],
};

// The controls a style's component has, each set to its default unless the visitor changed it. A variant another
// style doesn't have falls back to the default there.
export function resolvePlayground(style: StyleId, slug: string, changed: Settings = {}) {
  const playground = playgrounds[slug];
  if (!playground) return undefined;

  const choices = axes(style, slug).map(({ prop, values }) => ({
    name: prop,
    values,
    value: usual[prop]?.find((value) => values.includes(value)) ?? values[0],
  }));
  const defaults: Settings = Object.fromEntries([
    ...playground.text.map(({ name, value }) => [name, value]),
    ...choices.map(({ name, value }) => [name, value]),
    ...playground.flags.map(({ name }) => [name, false]),
  ]);
  const settings: Settings = Object.fromEntries(
    Object.entries(defaults).map(([name, value]) => {
      const values = choices.find((choice) => choice.name === name)?.values;
      const next = changed[name];
      return [name, next === undefined || (values && !values.includes(String(next))) ? value : next];
    }),
  );
  const custom = Object.keys(defaults).some((name) => settings[name] !== defaults[name]);

  return { ...playground, choices, settings, custom };
}
