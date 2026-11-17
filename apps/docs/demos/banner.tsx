"use client";

import { Banner, Button } from "@replicas/ui";

export default function BannerDemo() {
  return (
    <Banner.Root variant="info" style={{ width: "100%", maxWidth: 520 }}>
      <Banner.Icon>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 7.25v3.5M8 5.25v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </Banner.Icon>
      <Banner.Content>
        <Banner.Title>Scheduled maintenance</Banner.Title>
        <Banner.Description>Sync will pause for ten minutes on Sunday at 02:00 UTC.</Banner.Description>
      </Banner.Content>
      <Banner.Actions>
        <Button size="small">Details</Button>
      </Banner.Actions>
    </Banner.Root>
  );
}
