"use client";

import { Fragment, type ReactNode } from "react";

function itemKey(item: unknown, index: number) {
  if (typeof item === "string" || typeof item === "number") return String(item);
  if (item && typeof item === "object" && "value" in item) return String(item.value);
  return `item-${index}`;
}

type ItemChildren = ReactNode | ((item: any) => ReactNode);

// A list given a render function draws from the list's own state.items: the matches for the current query when
// the root holds `items`, so typing filters. Static children pass through, and ui-sdk filters them itself.
export function useListChildren(children?: ItemChildren) {
  if (typeof children !== "function") return children;
  return (state: { items: readonly unknown[] }) =>
    state.items.map((item, index) => <Fragment key={itemKey(item, index)}>{children(item)}</Fragment>);
}
