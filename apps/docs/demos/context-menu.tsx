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
        <span style={{ color: "var(--text-tertiary)" }}>PDF</span>
        Quarterly report
      </ContextMenu.Trigger>
      <ContextMenu.Popup>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>O</ContextMenu.Shortcut>}>Open</ContextMenu.Item>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>R</ContextMenu.Shortcut>}>Rename</ContextMenu.Item>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>D</ContextMenu.Shortcut>}>Duplicate</ContextMenu.Item>
        <ContextMenu.Item shortcut={<ContextMenu.Shortcut>S</ContextMenu.Shortcut>}>Share</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item
          shortcut={
            <>
              <ContextMenu.Shortcut>⌘</ContextMenu.Shortcut>
              <ContextMenu.Shortcut>L</ContextMenu.Shortcut>
            </>
          }
        >
          Copy link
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
