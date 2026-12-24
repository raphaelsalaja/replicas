import type { ReactNode } from "react";
import type { Item } from "@/components/prop-grid";
import { axes } from "@/lib/manifests";
import type { StyleId } from "@/lib/styles";

/** Draws a component's grids, given the style's own variants and sizes. */
export type Sheet = (own: { variants: Item[]; sizes: Item[]; shapes: Item[]; has: (feature: string) => boolean }) => ReactNode;

const held = (label: string, states: string): Item => ({ label, props: { "data-force": states }, state: true });

export const normal: Item = { label: "default" };
export const hover = held("hover", "hover");
export const active = held("active", "hover active");
export const focused = held("focused", "focus focus-visible focus-within");
export const highlighted = held("highlighted", "highlighted");
export const invalid: Item = { label: "invalid", props: { "aria-invalid": true, "data-invalid": "" }, state: true };
export const disabled: Item = { label: "disabled", props: { disabled: true }, state: true };

export const controls = [normal, hover, focused, disabled];
export const inputs = [normal, hover, focused, invalid, disabled];
export const options = [normal, highlighted, disabled];

export const off = (name: string, prop = name): Item => ({ label: `${name}: false`, props: { [prop]: false } });
export const on = (name: string, prop = name): Item => ({ label: `${name}: true`, props: { [prop]: true } });
export const either = (name: string, prop = name) => [off(name, prop), on(name, prop)];

export const axis = (style: StyleId, slug: string, prop: string): Item[] =>
  (axes(style, slug).find((own) => own.prop === prop)?.values ?? []).map((value) => ({
    label: `${prop}: ${value}`,
    props: { [prop]: value },
  }));

/** Each outer item becomes a bracket around a copy of the inner ones. */
export const nest = (outer: Item[], inner: Item[]): Item[] =>
  outer.flatMap(({ label, props }) => inner.map((item) => ({ ...item, group: label, props: { ...props, ...item.props } })));

export const row = { display: "flex", alignItems: "center", gap: 8 } as const;
export const below = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4 } as const;
