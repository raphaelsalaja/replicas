"use client";

import { Meter } from "@replicas/ui";

export default function MeterDemo() {
  return (
    <Meter.Root value={72}>
      <Meter.Label>Project completion</Meter.Label>
      <Meter.Value />
      <Meter.Track />
    </Meter.Root>
  );
}
