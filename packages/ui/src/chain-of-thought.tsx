import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<BaseCollapsible.Root.Props, "className"> & {
  className?: string;
  status?: string;
};

function Root({ className, status, ...props }: RootProps) {
  return <BaseCollapsible.Root className={join("ui-chain-of-thought", className)} data-status={status} {...props} />;
}

type TriggerProps = Omit<BaseCollapsible.Trigger.Props, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Trigger({ className, icon, description, children, ...props }: TriggerProps) {
  return (
    <BaseCollapsible.Trigger className={join("ui-chain-of-thought-trigger", className)} {...props}>
      {icon ? <span className="ui-chain-of-thought-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-chain-of-thought-title">{children}</span>
      {description ? <span className="ui-chain-of-thought-description">{description}</span> : null}
      <svg className="ui-chain-of-thought-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </BaseCollapsible.Trigger>
  );
}

function Content({ className, ...props }: Omit<BaseCollapsible.Panel.Props, "className"> & { className?: string }) {
  return <BaseCollapsible.Panel className={join("ui-chain-of-thought-content", className)} {...props} />;
}

type StepProps = Omit<ComponentProps<"div">, "title"> & {
  icon?: ReactNode;
  label: ReactNode;
  description?: ReactNode;
  status?: string;
};

function Step({ className, icon, label, description, status, children, ...props }: StepProps) {
  return (
    <div className={join("ui-chain-of-thought-step", className)} data-status={status} {...props}>
      <span className="ui-chain-of-thought-step-icon" aria-hidden>{icon}</span>
      <div className="ui-chain-of-thought-step-body">
        <p className="ui-chain-of-thought-step-label">{label}</p>
        {description ? <p className="ui-chain-of-thought-step-description">{description}</p> : null}
        {children}
      </div>
    </div>
  );
}

function SearchResults({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-chain-of-thought-results", className)} {...props} />;
}

function SearchResult({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-chain-of-thought-result", className)} {...props} />;
}

export const ChainOfThought = {
  Root,
  Trigger,
  Content,
  Step,
  SearchResults,
  SearchResult,
};
