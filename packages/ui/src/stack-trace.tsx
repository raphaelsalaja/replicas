import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: Omit<ComponentProps<typeof Collapsible>, "className"> & { className?: string }) {
  return <Collapsible className={join("ui-stack-trace", className)} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
};

function Trigger({ className, icon, children, ...props }: TriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-stack-trace-trigger", className)} {...props}>
      <span className="ui-stack-trace-icon" aria-hidden>
        {icon ?? (
          <svg viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M6 6l4 4M10 6l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <span className="ui-stack-trace-title">{children as ReactNode}</span>
      <svg className="ui-stack-trace-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </CollapsibleTrigger>
  );
}

function Content({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-stack-trace-content", className)} {...props} />;
}

type ErrorProps = ComponentProps<"p"> & { type?: ReactNode };

function ErrorMessage({ className, type, children, ...props }: ErrorProps) {
  return (
    <p className={join("ui-stack-trace-error", className)} {...props}>
      {type ? <span className="ui-stack-trace-error-type">{type}: </span> : null}
      <span className="ui-stack-trace-error-message">{children}</span>
    </p>
  );
}

function Frames({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={join("ui-stack-trace-frames", className)} {...props} />;
}

type FrameProps = ComponentProps<"li"> & {
  name?: ReactNode;
  location: ReactNode;
  internal?: boolean;
};

function Frame({ className, name, location, internal = false, ...props }: FrameProps) {
  return (
    <li className={join("ui-stack-trace-frame", className)} data-internal={internal || undefined} {...props}>
      <span className="ui-stack-trace-at">at </span>
      {name ? <span className="ui-stack-trace-function">{name} </span> : null}
      <span className="ui-stack-trace-location">{location}</span>
    </li>
  );
}

export const StackTrace = {
  Root,
  Trigger,
  Content,
  Error: ErrorMessage,
  Frames,
  Frame,
};
