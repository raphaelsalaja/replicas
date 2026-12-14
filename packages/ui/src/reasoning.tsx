import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps,  ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<ComponentProps<typeof Collapsible>, "className"> & {
  className?: string;
  status?: string;
};

function Root({ className, status, ...props }: RootProps) {
  return <Collapsible className={join("ui-reasoning", className)} data-status={status} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Trigger({ className, icon, description, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-reasoning-trigger", className)} {...props}>
      {icon ? <span className="ui-reasoning-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-reasoning-title">{children as ReactNode}</span>
      {description ? <span className="ui-reasoning-description">{description}</span> : null}
      <svg className="ui-reasoning-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Content({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-reasoning-content", className)} {...props} />;
}

export const Reasoning = {
  Root,
  Trigger,
  Content,
};
