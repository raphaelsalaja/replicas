import type { ComponentProps } from "react";
import { join } from "./utils";

export type SpinnerProps = ComponentProps<"span"> & {
  size?: string;
  label?: string;
};

export function Spinner({ className, size = "medium", label = "Loading", ...props }: SpinnerProps) {
  return <span role="status" aria-label={label} className={join("ui-spinner", className)} data-size={size} {...props} />;
}
