"use client";

import { Skeleton } from "@replicas/ui";

export default function SkeletonDemo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, width: 280 }}>
      <Skeleton variant="circle" width={32} height={32} />
      <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
        <Skeleton width="60%" />
        <Skeleton width="90%" />
      </div>
    </div>
  );
}
