import { Collapsible as SdkCollapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Trigger({ className, children, ...props }: Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & { className?: string }) {
  return (
    <CollapsibleTrigger className={join("ui-collapsible-trigger", className)} {...props}>
      {children as ReactNode}
      <svg className="ui-collapsible-caret" viewBox="0 0 8 8" fill="currentColor" aria-hidden>
        <path d="M1 2.5h6L4 6z" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Panel({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-collapsible-panel", className)} {...props} />;
}

export const Collapsible = {
  Root: SdkCollapsible,
  Trigger,
  Panel,
};
