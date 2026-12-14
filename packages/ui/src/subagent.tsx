import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<ComponentProps<typeof Collapsible>, "className"> & {
  className?: string;
  status?: string;
};

function Root({ className, status, ...props }: RootProps) {
  return <Collapsible className={join("ui-subagent", className)} data-status={status} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Trigger({ className, icon, description, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-subagent-trigger", className)} {...props}>
      {icon ? <span className="ui-subagent-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-subagent-title">{children as ReactNode}</span>
      {description ? <span className="ui-subagent-description">{description}</span> : null}
      <svg className="ui-subagent-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Content({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-subagent-content", className)} {...props} />;
}

function Prompt({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-subagent-prompt", className)} {...props} />;
}

function Meta({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-subagent-meta", className)} {...props} />;
}

function Steps({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-subagent-steps", className)} {...props} />;
}

type StepProps = ComponentProps<"div"> & { icon?: ReactNode; status?: string };

function Step({ className, icon, status, children, ...props }: StepProps) {
  return (
    <div className={join("ui-subagent-step", className)} data-status={status} {...props}>
      {icon ? <span className="ui-subagent-step-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-subagent-step-label">{children}</span>
    </div>
  );
}

function Result({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-subagent-result", className)} {...props} />;
}

export const Subagent = {
  Root,
  Trigger,
  Content,
  Prompt,
  Meta,
  Steps,
  Step,
  Result,
};
