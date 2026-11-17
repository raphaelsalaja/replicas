import type { ComponentProps } from "react";
import { join } from "./utils";

export type BadgeProps = ComponentProps<"span"> & {
  variant?: string;
  size?: string;
  dot?: boolean;
};

export function Badge({ className, variant = "default", size = "medium", dot = false, children, ...props }: BadgeProps) {
  return (
    <span className={join("ui-badge", className)} data-variant={variant} data-size={size} {...props}>
      {dot ? <span className="ui-badge-dot" aria-hidden /> : null}
      {children}
    </span>
  );
}
