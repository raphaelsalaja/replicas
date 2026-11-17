"use client";

import { Button, Tooltip } from "@replicas/ui";

export const features = { IconOnly: "iconOnly", LoadingState: "loading" };

const plus = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden>
    <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export function WithIcon() {
  return (
    <Button variant="primary">
      {plus}
      New issue
    </Button>
  );
}

export function IconOnly() {
  return (
    <Tooltip content="New issue">
      <Button iconOnly aria-label="New issue">
        {plus}
      </Button>
    </Tooltip>
  );
}

export function LoadingState() {
  return <Button loading>Saving</Button>;
}

export function DisabledState() {
  return <Button disabled>Archive</Button>;
}

export function LinkAsButton() {
  return <Button nativeButton={false} render={<a href="#" />}>Open docs</Button>;
}
