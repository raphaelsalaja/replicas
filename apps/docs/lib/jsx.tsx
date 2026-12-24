import * as ui from "@replicas/ui";
import { Fragment, isValidElement, type ReactElement, type ReactNode } from "react";

type Props = Record<string, unknown>;

// Some parts go by more than one name, such as the items a menu and a context menu share.
const names = new Map<unknown, string[]>();
const add = (part: unknown, name: string) => names.set(part, [...(names.get(part) ?? []), name]);
for (const [name, value] of Object.entries(ui)) {
  if (typeof value === "function" || "$$typeof" in value) add(value, name);
  else for (const [part, component] of Object.entries(value)) add(component, `${name}.${part}`);
}

const nameOf = (type: unknown, family?: string) => {
  if (typeof type === "string") return type;
  const all = names.get(type) ?? [];
  return all.find((name) => name.split(".")[0] === family) ?? all[0];
};

// What holds a picture in a state or gives it room on the canvas, and isn't part of using the component.
function staged(name: string, value: unknown, part: string) {
  if (value === undefined || value === false || value === "" || typeof value === "function") return true;
  // Held on one tab, and copied it would never let go.
  if (part === "Tabs.Root" && name === "value") return true;
  if (name === "children" || name === "open" || name.startsWith("data-")) return true;
  if (name === "className") return String(value).startsWith("still-");
  if (name === "style") return Object.keys(value as object).every((key) => key === "width");
  return false;
}

const literal = (value: unknown): string => {
  if (Array.isArray(value)) return `[${value.map(literal).join(", ")}]`;
  if (value && typeof value === "object") return `{ ${Object.entries(value).map(([key, item]) => `${key}: ${literal(item)}`).join(", ")} }`;
  return JSON.stringify(value);
};

const WIDTH = 80;
const indent = (lines: string[]) => lines.map((line) => `  ${line}`);

function attribute(name: string, value: unknown, family?: string): string[] {
  if (value === true) return [name];
  if (typeof value === "string" && !value.includes('"')) return [`${name}="${value}"`];
  if (!isValidElement(value)) return [`${name}={${literal(value)}}`];
  const lines = value.type === Fragment ? ["<>", ...indent(print(value, family)), "</>"] : print(value, family);
  return lines.length === 1 ? [`${name}={${lines[0]}}`] : [`${name}={`, ...indent(lines), "}"];
}

function print(node: ReactNode, family?: string): string[] {
  if (Array.isArray(node)) return node.flatMap((child) => print(child, family));
  if (typeof node === "string" || typeof node === "number") return [String(node)];
  if (!isValidElement(node)) return [];
  const { type, props } = node as ReactElement<Props>;
  if (type === Fragment) return print(props.children as ReactNode, family);

  const name = nameOf(type, family);
  if (!name) return print(props.children as ReactNode, family);
  const kept = Object.entries(props).filter(([key, value]) => !staged(key, value, name));
  const inside = name.includes(".") ? name.split(".")[0] : family;
  const children = print(props.children as ReactNode, inside);
  // A box that only placed things on the canvas.
  if (name === "div" && (kept.length === 0 || String(props.className).startsWith("still-"))) return children;

  const attributes = kept.map(([key, value]) => attribute(key, value, inside));
  const end = children.length ? ">" : " />";
  const flat = `<${[name, ...attributes.map((lines) => lines.join(""))].join(" ")}${end}`;
  const fits = attributes.every((lines) => lines.length === 1) && flat.length <= WIDTH;
  const open = fits ? [flat] : [`<${name}`, ...indent(attributes.flat()), end.trim()];
  if (!children.length) return open;
  const whole = `${flat}${children[0]}</${name}>`;
  if (fits && children.length === 1 && whole.length <= WIDTH && !children[0].startsWith("<")) return [whole];
  return [...open, ...indent(children), `</${name}>`];
}

/** The code for what a picture on the canvas shows, without what only holds it there. */
export const toJsx = (node: ReactNode) => print(node).join("\n");
