"use client";

import { Toolbar } from "@replicas/ui";

export default function ToolbarDemo() {
  return (
    <Toolbar.Root aria-label="Selected files">
      <span style={{ padding: "0 8px 0 6px", color: "var(--surface-text-muted)" }}>2 selected</span>
      <Toolbar.Separator />
      <Toolbar.Group aria-label="Actions">
        <Toolbar.Button>Download</Toolbar.Button>
        <Toolbar.Button>Share</Toolbar.Button>
        <Toolbar.Button>Copy</Toolbar.Button>
        <Toolbar.Button>Rename</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Button>Move to folder</Toolbar.Button>
    </Toolbar.Root>
  );
}
