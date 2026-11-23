"use client";

import { CodeBlock, Tooltip } from "@replicas/ui";

const code = `export async function POST(request: Request) {
  const { messages } = await request.json();
  const result = streamText({ model, messages });
  return result.toUIMessageStreamResponse();
}`;

export default function CodeBlockDemo() {
  return (
    <CodeBlock.Root language="ts" style={{ width: "100%", maxWidth: 520 }}>
      <CodeBlock.Header>
        <CodeBlock.Title>app/api/chat/route.ts</CodeBlock.Title>
        <CodeBlock.Actions>
          <Tooltip content="Copy" side="top">
            <CodeBlock.Copy value={code} />
          </Tooltip>
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content lineNumbers highlight>
        {code}
      </CodeBlock.Content>
    </CodeBlock.Root>
  );
}
