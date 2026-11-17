"use client";

import { Progress } from "@replicas/ui";

export default function ProgressDemo() {
  return (
    <Progress.Root value={16} max={25}>
      <Progress.Label>Cycle 24</Progress.Label>
      <Progress.Value>{(_, value) => `${value} of 25 issues`}</Progress.Value>
      <Progress.Track />
    </Progress.Root>
  );
}
