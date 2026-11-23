"use client";

import { Button, Terminal } from "@replicas/ui";

const output = `> acme@0.1.0 lint
> eslint .

app/api/chat/route.ts
  14:7  error  'model' is assigned a value but never used  no-unused-vars

✖ 1 problem (1 error, 0 warnings)`;

export default function TerminalDemo() {
  return (
    <Terminal.Root status="error" style={{ width: "100%", maxWidth: 480 }}>
      <Terminal.Header>
        <Terminal.Title>Shell</Terminal.Title>
        <Terminal.Command>pnpm lint</Terminal.Command>
        <Terminal.Status>Exit code 1</Terminal.Status>
        <Terminal.Actions>
          <Terminal.Copy value={output} />
          <Button size="small" variant="ghost">
            Retry
          </Button>
        </Terminal.Actions>
      </Terminal.Header>
      <Terminal.Output>{output}</Terminal.Output>
    </Terminal.Root>
  );
}
