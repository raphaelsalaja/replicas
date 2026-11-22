import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = Omit<BaseCollapsible.Root.Props, "className"> & {
  className?: string;
  status?: string;
};

function Root({ className, status, ...props }: RootProps) {
  return <BaseCollapsible.Root className={join("ui-task", className)} data-status={status} {...props} />;
}

type TriggerProps = Omit<BaseCollapsible.Trigger.Props, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Trigger({ className, icon, description, children, ...props }: TriggerProps) {
  return (
    <BaseCollapsible.Trigger className={join("ui-task-trigger", className)} {...props}>
      {icon ? <span className="ui-task-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-task-title">{children}</span>
      {description ? <span className="ui-task-description">{description}</span> : null}
      <svg className="ui-task-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </BaseCollapsible.Trigger>
  );
}

function Content({ className, ...props }: Omit<BaseCollapsible.Panel.Props, "className"> & { className?: string }) {
  return <BaseCollapsible.Panel className={join("ui-task-content", className)} {...props} />;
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
