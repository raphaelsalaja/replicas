"use client";

import { Toolbar } from "@replicas/ui";

export default function ToolbarDemo() {
  return (
    <Toolbar.Root aria-label="Selected issues">
      <span style={{ padding: "0 8px 0 6px", color: "var(--surface-text-muted)" }}>2 selected</span>
      <Toolbar.Separator />
      <Toolbar.Group aria-label="Properties">
        <Toolbar.Button>Status</Toolbar.Button>
        <Toolbar.Button>Priority</Toolbar.Button>
        <Toolbar.Button>Assignee</Toolbar.Button>
        <Toolbar.Button>Labels</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Button>Move to cycle</Toolbar.Button>
    </Toolbar.Root>
  );
}
