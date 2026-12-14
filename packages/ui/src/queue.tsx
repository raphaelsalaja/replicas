import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-queue", className)} {...props} />;
}

function Section({ className, ...props }: Omit<ComponentProps<typeof Collapsible>, "className"> & { className?: string }) {
  return <Collapsible className={join("ui-queue-section", className)} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  count?: ReactNode;
};

function SectionTrigger({ className, count, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-queue-section-trigger", className)} {...props}>
      <svg className="ui-queue-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="ui-queue-section-label">{children as ReactNode}</span>
      {count !== undefined ? <span className="ui-queue-section-count">{count}</span> : null}
    </CollapsibleTrigger>
  );
}

function SectionContent({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-queue-section-content", className)} {...props} />;
}

function List({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={join("ui-queue-list", className)} {...props} />;
}

type ItemProps = ComponentProps<"li"> & { done?: boolean; description?: ReactNode };

function Item({ className, done = false, description, children, ...props }: ItemProps) {
  return (
    <li className={join("ui-queue-item", className)} data-done={done || undefined} {...props}>
      <span className="ui-queue-item-indicator" aria-hidden>
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M5 8.25l2 2 4-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="ui-queue-item-body">
        <span className="ui-queue-item-label">{children}</span>
        {description ? <span className="ui-queue-item-description">{description}</span> : null}
      </span>
    </li>
  );
}

export const Queue = {
  Root,
  Section,
  SectionTrigger,
  SectionContent,
  List,
  Item,
};
