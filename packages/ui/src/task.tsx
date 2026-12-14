import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<ComponentProps<typeof Collapsible>, "className"> & {
  className?: string;
  status?: string;
};

function Root({ className, status, ...props }: RootProps) {
  return <Collapsible className={join("ui-task", className)} data-status={status} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Trigger({ className, icon, description, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-task-trigger", className)} {...props}>
      {icon ? <span className="ui-task-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-task-title">{children as ReactNode}</span>
      {description ? <span className="ui-task-description">{description}</span> : null}
      <svg className="ui-task-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Content({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-task-content", className)} {...props} />;
}

type ItemProps = ComponentProps<"div"> & { icon?: ReactNode; status?: string };

function Item({ className, icon, status, children, ...props }: ItemProps) {
  return (
    <div className={join("ui-task-item", className)} data-status={status} {...props}>
      {icon ? <span className="ui-task-item-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-task-item-label">{children}</span>
    </div>
  );
}

function File({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-task-file", className)} {...props} />;
}

export const Task = {
  Root,
  Trigger,
  Content,
  Item,
  File,
};
