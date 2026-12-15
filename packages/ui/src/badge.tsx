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
      {/* Lays out as if it weren't there. A style that paints a layer under the label overrides this. */}
      <span className="ui-badge-label" style={{ display: "contents" }}>
        {dot ? <span className="ui-badge-dot" aria-hidden /> : null}
        {children}
      </span>
    </span>
  );
}
