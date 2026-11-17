import type { ComponentProps } from "react";
import { join } from "./utils";

export type LabelProps = ComponentProps<"label"> & {
  size?: string;
  required?: boolean;
  optional?: boolean;
};

export function Label({ className, size, required = false, optional = false, children, ...props }: LabelProps) {
  return (
    <label className={join("ui-label", className)} data-size={size} {...props}>
      {children}
      {required ? (
        <span className="ui-label-required" aria-hidden>
          *
        </span>
      ) : null}
      {optional ? <span className="ui-label-optional">Optional</span> : null}
    </label>
  );
}
