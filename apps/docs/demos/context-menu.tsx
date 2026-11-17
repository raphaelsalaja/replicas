"use client";

import { ContextMenu } from "@replicas/ui";

export default function ContextMenuDemo() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          width: 320,
          height: 36,
          padding: "0 12px",
          boxSizing: "border-box",
          border: "0.5px solid var(--border-secondary)",
          borderRadius: "var(--radius-control)",
          fontSize: "var(--font-size-small)",
          color: "var(--text-primary)",
        }}
      >
        <span style={{ color: "var(--text-tertiary)" }}>ENG-1423</span>
        Fix sync conflicts on reconnect
      </ContextMenu.Trigger>
      <ContextMenu.Popup>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>S</ContextMenu.Shortcut>}>Status</ContextMenu.Item>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>A</ContextMenu.Shortcut>}>Assignee</ContextMenu.Item>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>P</ContextMenu.Shortcut>}>Priority</ContextMenu.Item>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>L</ContextMenu.Shortcut>}>Labels</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item
          shortcut={
            <>
              <ContextMenu.Shortcut>⌘</ContextMenu.Shortcut>
              <ContextMenu.Shortcut>.</ContextMenu.Shortcut>
            </>
          }
        >
          Copy issue ID
        </ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item
          shortcut={
            <>
              <ContextMenu.Shortcut>⌘</ContextMenu.Shortcut>
              <ContextMenu.Shortcut>⌫</ContextMenu.Shortcut>
            </>
          }
        >
          Delete
        </ContextMenu.Item>
      </ContextMenu.Popup>
    </ContextMenu.Root>
  );
}
