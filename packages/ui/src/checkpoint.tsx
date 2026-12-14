import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-checkpoint", className)} {...props} />;
}

function Icon({ className, children, ...props }: ComponentProps<"span">) {
  return (
    <span className={join("ui-checkpoint-icon", className)} aria-hidden {...props}>
      {children ?? (
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M4.5 2.5h7v11L8 11l-3.5 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

function Label({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-checkpoint-label", className)} {...props} />;
}

function Trigger({ className, ...props }: Omit<ComponentProps<typeof SdkButton>, "className"> & { className?: string }) {
  return <SdkButton className={join("ui-checkpoint-trigger", className)} {...props} />;
}

export const Checkpoint = {
  Root,
  Icon,
  Label,
  Trigger,
};
