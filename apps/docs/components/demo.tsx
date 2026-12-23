import type { ReactNode } from "react";
import type { StyleId } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { Preview } from "./preview";
import { type StyleOption, StylePicker } from "./style-switcher";

type DemoProps = {
  style: StyleId;
  options: StyleOption[];
  actions: ReactNode;
  prompt: string;
  source: string;
  children: ReactNode;
};

// One bar runs the whole page: it picks the style of the demo and every example below, and copies that same style.
export function Demo({ style, options, actions, prompt, source, children }: DemoProps) {
  return (
    <>
      <div className="demo-bar">
        <div className="demo-bar-row">
          <StylePicker options={options} steps />
          {actions}
        </div>
      </div>
      <div className="example" id="demo">
        <Preview style={style}>{children}</Preview>
        <CodeBlock
          code={prompt}
          className="example-code prompt-block"
          foldLabels={["Show what you'll copy", "Hide"]}
          copyable={false}
          plain
          fold
        />
      </div>
      <p className="demo-source">{source}</p>
    </>
  );
}
