import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<ComponentProps<typeof Collapsible>, "className"> & {
  className?: string;
  status?: string;
};

function Root({ className, status, ...props }: RootProps) {
  return <Collapsible className={join("ui-plan", className)} data-status={status} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Trigger({ className, icon, description, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-plan-trigger", className)} {...props}>
      {icon ? <span className="ui-plan-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-plan-title">{children as ReactNode}</span>
      {description ? <span className="ui-plan-progress">{description}</span> : null}
      <svg className="ui-plan-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Content({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-plan-content", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-plan-description", className)} {...props} />;
}

function Steps({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={join("ui-plan-steps", className)} {...props} />;
}

type StepProps = ComponentProps<"li"> & { status?: "pending" | "running" | "done" | "error" };

function Step({ className, status = "pending", children, ...props }: StepProps) {
  return (
    <li className={join("ui-plan-step", className)} data-status={status} {...props}>
      <span className="ui-plan-step-indicator" aria-hidden>
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M5 8.25l2 2 4-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="ui-plan-step-label">{children}</span>
    </li>
  );
}

export const Plan = {
  Root,
  Trigger,
  Content,
  Description,
  Steps,
  Step,
};
