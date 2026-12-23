import type { ReactNode } from "react";
import { Playground } from "./playground";
import { type StyleOption, StyleStepper } from "./style-switcher";

type DemoProps = {
  slug: string;
  options: StyleOption[];
  actions: ReactNode;
  source: string;
  children: ReactNode;
};

// One bar runs the whole page: it picks the style of the demo and every example below, and copies that same style.
export function Demo({ slug, options, actions, source, children }: DemoProps) {
  return (
    <>
      <div className="demo-bar">
        <div className="demo-bar-row">
          <StyleStepper options={options} />
          {actions}
        </div>
      </div>
      <Playground slug={slug} options={options}>
        {children}
      </Playground>
      <p className="demo-source">{source}</p>
    </>
  );
}
