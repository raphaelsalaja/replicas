"use client";

import { Badge, Spinner, Subagent } from "@replicas/ui";

const bot = (
  <svg viewBox="0 0 16 16" fill="none">
    <rect x="3" y="5" width="10" height="8" rx="2" stroke="currentColor" strokeWidth="1.25" />
    <path d="M8 2.5V5M6 9h.01M10 9h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const check = (
  <svg viewBox="0 0 16 16" fill="none">
    <path d="M4 8.5l2.5 2.5L12 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function SubagentDemo() {
  return (
    <Subagent.Root defaultOpen status="running" style={{ width: "100%", maxWidth: 420 }}>
      <Subagent.Trigger icon={bot} description="18s">
        Running the research agent
      </Subagent.Trigger>
      <Subagent.Content>
        <Subagent.Prompt>Find where the image cache key is built and what it depends on.</Subagent.Prompt>
        <Subagent.Meta>
          <Badge>Fast model</Badge>
          <Badge>Read only</Badge>
        </Subagent.Meta>
        <Subagent.Steps>
          <Subagent.Step icon={check}>Searched for cacheKey in scripts</Subagent.Step>
          <Subagent.Step icon={check}>Read scripts/optimize-images.ts</Subagent.Step>
          <Subagent.Step icon={<Spinner size="small" />} status="running">
            Reading next.config.ts
          </Subagent.Step>
        </Subagent.Steps>
      </Subagent.Content>
    </Subagent.Root>
  );
}
