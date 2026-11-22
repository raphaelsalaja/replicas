import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, status, ...props }: ComponentProps<"div"> & { status?: string }) {
  return <div className={join("ui-terminal", className)} data-status={status} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-terminal-header", className)} {...props} />;
}

function Command({ className, children, ...props }: ComponentProps<"code">) {
  return (
    <code className={join("ui-terminal-command", className)} {...props}>
      <span className="ui-terminal-prompt" aria-hidden>
        ${" "}
      </span>
      {children}
    </code>
  );
}

function Status({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-terminal-status", className)} {...props} />;
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-terminal-actions", className)} {...props} />;
}

function Output({ className, ...props }: ComponentProps<"pre">) {
  return <pre className={join("ui-terminal-output", className)} tabIndex={0} {...props} />;
}

export const Terminal = {
  Root,
  Header,
  Command,
  Status,
  Actions,
  Output,
};
