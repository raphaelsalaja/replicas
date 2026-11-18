"use client";

import { Text } from "@replicas/ui";

export default function TextDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 420 }}>
      <Text variant="heading">Getting started</Text>
      <Text>Invite your team, upload a few files and create your first project.</Text>
      <Text tone="secondary">Takes about five minutes</Text>
    </div>
  );
}
