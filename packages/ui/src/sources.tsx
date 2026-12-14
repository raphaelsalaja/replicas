import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: Omit<ComponentProps<typeof Collapsible>, "className"> & { className?: string }) {
  return <Collapsible className={join("ui-sources", className)} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
};

function Trigger({ className, icon, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-sources-trigger", className)} {...props}>
      {icon ? <span className="ui-sources-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-sources-title">{children as ReactNode}</span>
      <svg className="ui-sources-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Content({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-sources-content", className)} {...props} />;
}

type SourceProps = Omit<ComponentProps<"a">, "title"> & {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
};

function Source({ className, icon, title, description, children, ...props }: SourceProps) {
  return (
    <a className={join("ui-sources-source", className)} target="_blank" rel="noreferrer" {...props}>
      {icon ? <span className="ui-sources-source-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-sources-source-title">{title}</span>
      {description ? <span className="ui-sources-source-description">{description}</span> : null}
      {children}
      <span className="ui-sources-source-hint">(opens in a new tab)</span>
      <svg className="ui-sources-source-arrow" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M5.5 10.5l5-5M6.5 5.5h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

export const Sources = {
  Root,
  Trigger,
  Content,
  Source,
};
