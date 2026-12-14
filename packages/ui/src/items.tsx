"use client";

import { createContext, Fragment, type ReactNode, use } from "react";

const ItemsContext = createContext<readonly unknown[]>([]);

export function ItemsProvider({ items, children }: { items?: readonly unknown[]; children: ReactNode }) {
  return <ItemsContext value={items ?? []}>{children}</ItemsContext>;
}

function itemKey(item: unknown, index: number) {
  if (typeof item === "string" || typeof item === "number") return String(item);
  if (item && typeof item === "object" && "value" in item) return String(item.value);
  return `item-${index}`;
}

export function ListItems({ children }: { children?: ReactNode | ((item: any) => ReactNode) }) {
  const items = use(ItemsContext);
  if (typeof children !== "function") return children;
  return items.map((item, index) => <Fragment key={itemKey(item, index)}>{children(item)}</Fragment>);
}
