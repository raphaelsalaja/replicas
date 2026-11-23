"use client";

import { Button, EmailDraft } from "@replicas/ui";

export default function EmailDraftDemo() {
  return (
    <EmailDraft.Root style={{ width: "100%", maxWidth: 560 }}>
      <EmailDraft.Header>New email</EmailDraft.Header>
      <EmailDraft.Subject>Notes from Thursday's review</EmailDraft.Subject>
      <EmailDraft.Fields>
        <EmailDraft.Field label="From">
          <EmailDraft.Recipient>maya@acme.co</EmailDraft.Recipient>
        </EmailDraft.Field>
        <EmailDraft.Field label="To">
          <EmailDraft.Recipient>jordan@acme.co</EmailDraft.Recipient>
          <EmailDraft.Recipient>priya@acme.co</EmailDraft.Recipient>
        </EmailDraft.Field>
      </EmailDraft.Fields>
      <EmailDraft.Body>
        Hi both, here are the three decisions from Thursday: we ship the new onboarding on the 18th, billing moves to the
        new provider next sprint, and the mobile beta stays invite-only until the crash rate is under 1%.
      </EmailDraft.Body>
      <EmailDraft.Actions>
        <Button size="small">Discard</Button>
        <Button variant="primary" size="small">
          Send email
        </Button>
      </EmailDraft.Actions>
    </EmailDraft.Root>
  );
}
