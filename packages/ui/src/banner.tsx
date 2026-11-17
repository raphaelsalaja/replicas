import type { ComponentProps } from "react";
import { join } from "./utils";

type RootProps = ComponentProps<"div"> & {
  variant?: string;
};

function Root({ className, variant = "info", role, ...props }: RootProps) {
  const urgent = variant === "error" || variant === "danger" || variant === "warning";
  return (
    <div
      role={role ?? (urgent ? "alert" : "status")}
      className={join("ui-banner", className)}
      data-variant={variant}
      {...props}
    />
  );
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-banner-${name}`, className)} {...props} />;
  };

function Title({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-banner-title", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-banner-description", className)} {...props} />;
}

export const Banner = {
  Root,
  Icon: part("icon"),
  Content: part("content"),
  Title,
  Description,
  Actions: part("actions"),
};
