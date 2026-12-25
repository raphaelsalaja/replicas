"use client";

import { Progress } from "@replicas/ui";

export default function ProgressDemo() {
  return (
    <Progress.Root value={16} max={25}>
      <Progress.Label>Uploading</Progress.Label>
      <Progress.Value>{({ value }) => `${value} of 25 files`}</Progress.Value>
      <Progress.Track />
    </Progress.Root>
  );
}
