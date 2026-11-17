"use client";

import { PreviewCard } from "@replicas/ui";

export default function PreviewCardDemo() {
  return (
    <div style={{ fontSize: "var(--font-size-small)", color: "var(--text-secondary)" }}>
      Blocked by{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#">ENG-1423</PreviewCard.Trigger>
        <PreviewCard.Popup>
          <span style={{ fontSize: "var(--font-size-mini)", color: "var(--surface-text-muted)" }}>ENG-1423</span>
          <span style={{ fontWeight: "var(--font-weight-medium)", color: "var(--surface-text-strong)" }}>
            Fix sync conflicts on reconnect
          </span>
          <span style={{ fontSize: "var(--font-size-mini)", color: "var(--surface-text-muted)" }}>
            In Progress · High · Jordan Lee
          </span>
        </PreviewCard.Popup>
      </PreviewCard.Root>
    </div>
  );
}
