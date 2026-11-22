"use client";

import { Checkpoint } from "@replicas/ui";

export default function CheckpointDemo() {
  return (
    <Checkpoint.Root style={{ width: "100%", maxWidth: 420 }}>
      <Checkpoint.Icon />
      <Checkpoint.Label>Checkpoint</Checkpoint.Label>
      <Checkpoint.Trigger>Restore</Checkpoint.Trigger>
    </Checkpoint.Root>
  );
}
