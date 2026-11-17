"use client";

import { Button, Drawer } from "@replicas/ui";

const properties = [
  ["Status", "In Progress"],
  ["Priority", "High"],
  ["Assignee", "Raphael Salaja"],
  ["Cycle", "Cycle 24"],
  ["Estimate", "3 points"],
];

export default function DrawerDemo() {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>Issue details</Button>} />
      <Drawer.Popup>
        <Drawer.Content style={{ display: "flex", flexDirection: "column", gap: 18, padding: "18px 18.5px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: "var(--font-size-mini)", color: "var(--text-tertiary)" }}>PGD-12</span>
            <Drawer.Title>Fix sync on reconnect</Drawer.Title>
            <Drawer.Description style={{ margin: 0, color: "var(--surface-text-muted)" }}>
              Offline edits are dropped when the socket reconnects after sleep.
            </Drawer.Description>
          </div>
          <dl style={{ display: "grid", gridTemplateColumns: "96px 1fr", rowGap: 10, margin: 0 }}>
            {properties.map(([label, value]) => (
              <div key={label} style={{ display: "contents" }}>
                <dt style={{ color: "var(--text-tertiary)" }}>{label}</dt>
                <dd style={{ margin: 0, color: "var(--surface-text-strong)" }}>{value}</dd>
              </div>
            ))}
          </dl>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Drawer.Close render={<Button>Close</Button>} />
          </div>
        </Drawer.Content>
      </Drawer.Popup>
    </Drawer.Root>
  );
}
