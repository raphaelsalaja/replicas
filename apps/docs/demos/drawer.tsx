"use client";

import { Button, Drawer } from "@replicas/ui";

const properties = [
  ["Owner", "Alex Rivera"],
  ["Type", "PDF document"],
  ["Size", "2.4 MB"],
  ["Created", "12 November"],
  ["Shared with", "4 people"],
];

export default function DrawerDemo() {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button>File details</Button>} />
      <Drawer.Popup>
        <Drawer.Content style={{ display: "flex", flexDirection: "column", gap: 18, padding: "18px 18.5px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: "var(--font-size-mini)", color: "var(--text-tertiary)" }}>Documents</span>
            <Drawer.Title>Quarterly report</Drawer.Title>
            <Drawer.Description style={{ margin: 0, color: "var(--surface-text-muted)" }}>
              Revenue, costs and headcount for October to December.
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
