import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps } from "react";
import { join } from "./utils";

type RootProps = ComponentProps<"div"> & {
  from?: "user" | "assistant";
};

function Root({ className, from = "assistant", ...props }: RootProps) {
  return <div className={join("ui-message", className)} data-from={from} {...props} />;
}

function Content({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-message-content", className)} {...props} />;
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-message-actions", className)} {...props} />;
}

type ActionProps = Omit<ComponentProps<typeof SdkButton>, "className"> & {
  className?: string;
  label: string;
  pressed?: boolean;
};

function Action({ className, label, pressed, ...props }: ActionProps) {
  return (
    <SdkButton
      className={join("ui-message-action", className)}
      aria-label={label}
      aria-pressed={pressed}
      data-pressed={pressed || undefined}
      {...props}
    />
  );
}

function Timestamp({ className, ...props }: ComponentProps<"time">) {
  return <time className={join("ui-message-timestamp", className)} {...props} />;
}

export const Message = {
  Root,
  Content,
  Actions,
  Action,
  Timestamp,
};
