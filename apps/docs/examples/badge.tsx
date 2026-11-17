"use client";

import { Badge } from "@replicas/ui";

export const features = { WithDot: "dot" };

export function WithDot() {
  return (
    <Badge variant="success" dot>
      Online
    </Badge>
  );
}

export function Count() {
  return <Badge variant="info">12</Badge>;
}
