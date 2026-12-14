import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";
import { join } from "./utils";

function Frame({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-prompt-input-frame", className)} {...props} />;
}

type BarProps = ComponentProps<"div"> & { side?: "top" | "bottom" };

function Bar({ className, side = "top", ...props }: BarProps) {
  return <div className={join("ui-prompt-input-bar", className)} data-side={side} {...props} />;
}

function BarLabel({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-prompt-input-bar-label", className)} {...props} />;
}

function Root({ className, ...props }: ComponentProps<"form">) {
  return <form className={join("ui-prompt-input", className)} {...props} />;
}

function Attachments({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-prompt-input-attachments", className)} {...props} />;
}

function Textarea({ className, rows = 1, onKeyDown, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={join("ui-prompt-input-textarea", className)}
      rows={rows}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
        event.preventDefault();
        event.currentTarget.form?.requestSubmit();
      }}
      {...props}
    />
  );
}

function Footer({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-prompt-input-footer", className)} {...props} />;
}

function Tools({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-prompt-input-tools", className)} {...props} />;
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-prompt-input-actions", className)} {...props} />;
}

type ButtonProps = Omit<ComponentProps<typeof SdkButton>, "className"> & { className?: string; iconOnly?: boolean };

function Button({ className, iconOnly = false, ...props }: ButtonProps) {
  return <SdkButton className={join("ui-prompt-input-button", className)} data-icon-only={iconOnly || undefined} {...props} />;
}

type SubmitProps = Omit<ComponentProps<typeof SdkButton>, "className"> & {
  className?: string;
  status?: "ready" | "submitted" | "streaming" | "error";
  empty?: boolean;
};

function Submit({ className, status = "ready", empty = false, children, ...props }: SubmitProps) {
  const streaming = status === "streaming" || status === "submitted";
  return (
    <SdkButton
      className={join("ui-prompt-input-submit", className)}
      type={streaming ? "button" : "submit"}
      aria-label={streaming ? "Stop" : "Send"}
      data-status={status}
      data-empty={empty || undefined}
      {...props}
    >
      {children ??
        (streaming ? (
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
            <rect x="4" y="4" width="8" height="8" rx="1.5" />
          </svg>
        ) : (
          <>
            <svg className="ui-prompt-input-submit-send" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg className="ui-prompt-input-submit-voice" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M4 6.5v3M6.67 4v8M9.33 5.5v5M12 7v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </>
        ))}
    </SdkButton>
  );
}

export const PromptInput = {
  Frame,
  Bar,
  BarLabel,
  Root,
  Attachments,
  Textarea,
  Footer,
  Tools,
  Actions,
  Button,
  Submit,
};
