"use client";

import { Button, InputGroup } from "@replicas/ui";

export function WithButton() {
  return (
    <InputGroup.Root style={{ width: 320 }}>
      <InputGroup.Input defaultValue="https://linear.app/invite/x8k2" aria-label="Invite link" readOnly />
      <InputGroup.Addon>
        <Button size="small" variant="ghost">
          Copy
        </Button>
      </InputGroup.Addon>
    </InputGroup.Root>
  );
}

export function WithUnit() {
  return (
    <InputGroup.Root style={{ width: 160 }}>
      <InputGroup.Input defaultValue="8" aria-label="Estimate" inputMode="numeric" />
      <InputGroup.Addon>points</InputGroup.Addon>
    </InputGroup.Root>
  );
}
