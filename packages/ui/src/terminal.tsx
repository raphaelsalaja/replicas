import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";
import { join, useCopy } from "./utils";

function Root({ className, status, ...props }: ComponentProps<"div"> & { status?: string }) {
  return <div className={join("ui-terminal", className)} data-status={status} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-terminal-header", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-terminal-title", className)} {...props} />;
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

type CopyProps = Omit<ComponentProps<typeof SdkButton>, "className" | "value"> & { className?: string; value: string };

function Copy({ className, value, onClick, ...props }: CopyProps) {
  const { copied, copy } = useCopy(value);

  return (
    <SdkButton
      className={join("ui-terminal-copy", className)}
      aria-label={copied ? "Copied" : "Copy output"}
      data-copied={copied || undefined}
      onClick={(event, details) => {
        onClick?.(event, details);
        copy();
      }}
      {...props}
    >
      {copied ? (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M4 8.5l2.5 2.5L12 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M10.5 3.5V3a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5.5a1 1 0 0 0 1 1h.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      )}
    </SdkButton>
  );
}

function Output({ className, ...props }: ComponentProps<"pre">) {
  return <pre className={join("ui-terminal-output", className)} tabIndex={0} {...props} />;
}

export const Terminal = {
  Root,
  Header,
  Title,
  Command,
  Status,
  Actions,
  Copy,
  Output,
};
