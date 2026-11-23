"use client";

import { Sources } from "@replicas/ui";

const globe = (
  <svg viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.25" />
    <path d="M1.75 8h12.5M8 1.75c1.75 1.8 2.5 3.9 2.5 6.25S9.75 12.45 8 14.25C6.25 12.45 5.5 10.35 5.5 8S6.25 3.55 8 1.75z" stroke="currentColor" strokeWidth="1.25" />
  </svg>
);

export default function SourcesDemo() {
  return (
    <Sources.Root defaultOpen style={{ width: "100%", maxWidth: 420 }}>
      <Sources.Trigger icon={globe}>Used 3 sources</Sources.Trigger>
      <Sources.Content>
        <Sources.Source href="https://pnpm.io/cli/install" icon={globe} title="pnpm install" description="pnpm.io" />
        <Sources.Source href="https://pnpm.io/continuous-integration" icon={globe} title="Continuous Integration" description="pnpm.io" />
        <Sources.Source href="https://docs.github.com/actions" icon={globe} title="GitHub Actions documentation" description="docs.github.com" />
      </Sources.Content>
    </Sources.Root>
  );
}
