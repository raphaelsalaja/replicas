"use client";

import { Tag } from "@replicas/ui";

export const features = { WithColor: "color", Removable: "remove" };

export function WithColor() {
  return <Tag color="#4cb782">Shipped</Tag>;
}

export function Removable() {
  return <Tag onRemove={() => {}}>Frontend</Tag>;
}
