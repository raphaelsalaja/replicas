"use client";

import { Button, Tooltip } from "@replicas/ui";

export default function TooltipDemo() {
  return (
    <>
      <Tooltip content="Search" shortcut="/">
        <Button variant="ghost">Search</Button>
      </Tooltip>
      <Tooltip content="Create new file" shortcut="N">
        <Button variant="ghost">New file</Button>
      </Tooltip>
    </>
  );
}
