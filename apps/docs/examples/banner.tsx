"use client";

import { Banner, Button } from "@replicas/ui";

export function WithActions() {
  return (
    <Banner.Root variant="warning" style={{ width: "100%" }}>
      <Banner.Content>
        <Banner.Title>Your trial ends in 3 days</Banner.Title>
        <Banner.Description>Upgrade to keep unlimited storage and integrations.</Banner.Description>
      </Banner.Content>
      <Banner.Actions>
        <Button size="small" variant="ghost">
          Later
        </Button>
        <Button size="small" variant="primary">
          Upgrade
        </Button>
      </Banner.Actions>
    </Banner.Root>
  );
}

export function TitleOnly() {
  return (
    <Banner.Root variant="success" style={{ width: "100%" }}>
      <Banner.Content>
        <Banner.Title>Changes saved</Banner.Title>
      </Banner.Content>
    </Banner.Root>
  );
}
