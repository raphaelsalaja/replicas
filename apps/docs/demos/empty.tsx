"use client";

import { Button, Empty } from "@replicas/ui";

export default function EmptyDemo() {
  return (
    <Empty.Root>
      <Empty.Icon>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 10h16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </Empty.Icon>
      <Empty.Title>No issues</Empty.Title>
      <Empty.Description>Issues assigned to you will show up here.</Empty.Description>
      <Empty.Actions>
        <Button variant="primary">Create issue</Button>
      </Empty.Actions>
    </Empty.Root>
  );
}
