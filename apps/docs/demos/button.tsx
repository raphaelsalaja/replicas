"use client";

import { Button } from "@replicas/ui";

export default function ButtonDemo() {
  return (
    <>
      <Button variant="primary">Create issue</Button>
      <Button>Priority</Button>
      <Button variant="ghost">Cancel</Button>
      <Button size="small">Backlog</Button>
      <Button disabled>Disabled</Button>
    </>
  );
}
