"use client";

import { Text } from "@replicas/ui";

export default function TextDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 420 }}>
      <Text variant="heading">Cycle 24</Text>
      <Text>Nine issues are left in this cycle, with three days remaining.</Text>
      <Text tone="secondary">Started 11 November</Text>
    </div>
  );
}
