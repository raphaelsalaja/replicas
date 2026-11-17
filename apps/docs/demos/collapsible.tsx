"use client";

import { Collapsible } from "@replicas/ui";

const rowStyle = {
  display: "flex",
  alignItems: "center",
  height: 28,
  padding: "0 8px 0 20px",
  color: "var(--text-secondary)",
  fontSize: "var(--font-size-small)",
};

export default function CollapsibleDemo() {
  return (
    <Collapsible.Root defaultOpen style={{ display: "flex", flexDirection: "column", width: 220 }}>
      <Collapsible.Trigger style={{ alignSelf: "flex-start" }}>Your teams</Collapsible.Trigger>
      <Collapsible.Panel>
        <div style={rowStyle}>Engineering</div>
        <div style={rowStyle}>Design</div>
        <div style={rowStyle}>Product</div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
