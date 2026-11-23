"use client";

import { Spinner, Tool } from "@replicas/ui";

const terminal = (
  <svg viewBox="0 0 16 16" fill="none">
    <path d="M3.5 5l3 3-3 3M8 11h4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ToolDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%", maxWidth: 420 }}>
      <Tool.Root defaultOpen>
        <Tool.Trigger icon={terminal}>Ran node --version</Tool.Trigger>
        <Tool.Content>
          <Tool.Input>{`{ "command": "node --version" }`}</Tool.Input>
          <Tool.Output>v24.18.0</Tool.Output>
        </Tool.Content>
      </Tool.Root>
      <Tool.Root status="error">
        <Tool.Trigger icon={terminal}>Failed to run pnpm --version</Tool.Trigger>
        <Tool.Content>
          <Tool.Output error>command not found: pnpm</Tool.Output>
        </Tool.Content>
      </Tool.Root>
      <Tool.Root status="running">
        <Tool.Trigger icon={<Spinner size="small" />}>Running npm test</Tool.Trigger>
      </Tool.Root>
    </div>
  );
}
