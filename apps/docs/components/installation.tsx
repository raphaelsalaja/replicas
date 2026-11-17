"use client";

import { CodeBlock } from "./code-block";
import { useStyle } from "./style-provider";

export function Installation({ name }: { name: string }) {
  const { style } = useStyle();

  return (
    <>
      <p>Import the stylesheet for your style once, then import the component.</p>
      <CodeBlock code={`import "@replicas/${style}/styles.css";\nimport { ${name} } from "@replicas/ui";`} />
    </>
  );
}
