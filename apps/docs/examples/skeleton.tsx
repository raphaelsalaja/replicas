"use client";

import { Skeleton } from "@replicas/ui";

export function CardPlaceholder() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 280 }}>
      <Skeleton variant="rect" height={120} />
      <Skeleton width="70%" />
      <Skeleton width="40%" />
    </div>
  );
}
