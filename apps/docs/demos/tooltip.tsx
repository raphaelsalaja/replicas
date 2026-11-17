"use client";

import { Button, Tooltip } from "@replicas/ui";

export default function TooltipDemo() {
  return (
    <>
      <Tooltip content="Search" shortcut="/">
        <Button variant="ghost">Search</Button>
      </Tooltip>
      <Tooltip content="Create new issue" shortcut="C">
        <Button variant="ghost">New issue</Button>
      </Tooltip>
    </>
  );
}
