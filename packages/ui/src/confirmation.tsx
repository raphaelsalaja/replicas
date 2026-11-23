import type { ComponentProps } from "react";
import { join } from "./utils";

type RootProps = ComponentProps<"div"> & {
  state?: "pending" | "approved" | "denied";
};

function Root({ className, state = "pending", role, ...props }: RootProps) {
  return (
    <div
      role={role ?? (state === "pending" ? "group" : "status")}
      className={join("ui-confirmation", className)}
      data-state={state}
      {...props}
    />
  );
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-confirmation-${name}`, className)} {...props} />;
  };

function Title({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-confirmation-title", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-confirmation-description", className)} {...props} />;
}

function Code({ className, ...props }: ComponentProps<"pre">) {
  return <pre className={join("ui-confirmation-code", className)} {...props} />;
}

export const Confirmation = {
  Root,
  Icon: part("icon"),
  Content: part("content"),
  Title,
  Description,
  Code,
  Actions: part("actions"),
};
