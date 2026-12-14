import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<ComponentProps<typeof Collapsible>, "className"> & {
  className?: string;
  status?: string;
};

function Root({ className, status, ...props }: RootProps) {
  return <Collapsible className={join("ui-tool", className)} data-status={status} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Trigger({ className, icon, description, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-tool-trigger", className)} {...props}>
      {icon ? <span className="ui-tool-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-tool-title">{children as ReactNode}</span>
      {description ? <span className="ui-tool-description">{description}</span> : null}
      <svg className="ui-tool-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Content({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-tool-content", className)} {...props} />;
}

type SectionProps = ComponentProps<"div"> & { label?: ReactNode };

function Input({ className, label = "Input", children, ...props }: SectionProps) {
  return (
    <div className={join("ui-tool-section", className)} {...props}>
      <p className="ui-tool-label">{label}</p>
      <pre className="ui-tool-code">{children}</pre>
    </div>
  );
}

function Output({ className, label, error = false, children, ...props }: SectionProps & { error?: boolean }) {
  return (
    <div className={join("ui-tool-section", className)} data-error={error || undefined} {...props}>
      <p className="ui-tool-label">{label ?? (error ? "Error" : "Output")}</p>
      <pre className="ui-tool-code">{children}</pre>
    </div>
  );
}

export const Tool = {
  Root,
  Trigger,
  Content,
  Input,
  Output,
};
