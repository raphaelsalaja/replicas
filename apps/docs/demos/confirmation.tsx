"use client";

import { Button, Confirmation } from "@replicas/ui";

export default function ConfirmationDemo() {
  return (
    <Confirmation.Root style={{ width: "100%", maxWidth: 420 }}>
      <Confirmation.Icon>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3.5 5l3 3-3 3M8 11h4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Confirmation.Icon>
      <Confirmation.Content>
        <Confirmation.Title>Run this command?</Confirmation.Title>
        <Confirmation.Description>It deletes the build folder in this project.</Confirmation.Description>
        <Confirmation.Code>rm -rf dist</Confirmation.Code>
      </Confirmation.Content>
      <Confirmation.Actions>
        <Button size="small">Deny</Button>
        <Button size="small" variant="primary">
          Approve
        </Button>
      </Confirmation.Actions>
    </Confirmation.Root>
  );
}
