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

type ItemChildren = ReactNode | ((item: any) => ReactNode);

// A list given a render function draws from the list's own state.items: the matches for the current query when
// the root holds `items`, so typing filters. Static children pass through, and ui-sdk filters them itself.
export function useListChildren(children?: ItemChildren) {
  const items = use(ItemsContext);
  if (typeof children !== "function") return children;
  return (state: { items: readonly unknown[] }) =>
    (items.length > 0 ? state.items : items).map((item, index) => <Fragment key={itemKey(item, index)}>{children(item)}</Fragment>);
}
