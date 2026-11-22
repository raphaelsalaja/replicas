"use client";

import { Reasoning } from "@replicas/ui";

export default function ReasoningDemo() {
  return (
    <Reasoning.Root defaultOpen style={{ width: "100%", maxWidth: 420 }}>
      <Reasoning.Trigger description="12s">Thought</Reasoning.Trigger>
      <Reasoning.Content>
        The build log shows install and compile finish in under a minute. Image optimisation takes almost four, and it
        reruns on every deploy because the cache key includes the commit hash.
      </Reasoning.Content>
    </Reasoning.Root>
  );
}
