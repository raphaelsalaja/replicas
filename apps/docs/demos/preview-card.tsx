"use client";

import { PreviewCard } from "@replicas/ui";

export default function PreviewCardDemo() {
  return (
    <div style={{ fontSize: "var(--font-size-small)", color: "var(--text-secondary)" }}>
      Reviewed by{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#">Jordan Lee</PreviewCard.Trigger>
        <PreviewCard.Popup>
          <span style={{ fontSize: "var(--font-size-mini)", color: "var(--surface-text-muted)" }}>@jordan</span>
          <span style={{ fontWeight: "var(--font-weight-medium)", color: "var(--surface-text-strong)" }}>
            Jordan Lee
          </span>
          <span style={{ fontSize: "var(--font-size-mini)", color: "var(--surface-text-muted)" }}>
            Product Designer · London
          </span>
        </PreviewCard.Popup>
      </PreviewCard.Root>
    </div>
  );
}
