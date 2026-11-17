"use client";

import { Button, Card } from "@replicas/ui";

export default function CardDemo() {
  return (
    <Card.Root style={{ width: 320 }}>
      <Card.Header>
        <Card.Title>Mobile App</Card.Title>
        <Card.Description>Ship the redesigned onboarding flow.</Card.Description>
      </Card.Header>
      <Card.Content>12 of 18 issues done</Card.Content>
      <Card.Footer>
        <Button size="small">View project</Button>
      </Card.Footer>
    </Card.Root>
  );
}
