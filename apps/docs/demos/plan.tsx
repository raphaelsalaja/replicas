"use client";

import { Plan } from "@replicas/ui";

export default function PlanDemo() {
  return (
    <Plan.Root defaultOpen status="running" style={{ width: "100%", maxWidth: 420 }}>
      <Plan.Trigger description="2 of 5 done">Add dark mode</Plan.Trigger>
      <Plan.Content>
        <Plan.Description>
          Store the theme in a cookie so the server renders the right one and the page doesn't flash on load.
        </Plan.Description>
        <Plan.Steps>
          <Plan.Step status="done">Add a dark variant to the theme tokens</Plan.Step>
          <Plan.Step status="done">Read the theme from a cookie on the server</Plan.Step>
          <Plan.Step status="running">Add a toggle to the settings page</Plan.Step>
          <Plan.Step>Check contrast on the charts</Plan.Step>
          <Plan.Step>Update the screenshots</Plan.Step>
        </Plan.Steps>
      </Plan.Content>
    </Plan.Root>
  );
}
