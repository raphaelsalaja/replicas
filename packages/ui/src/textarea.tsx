import type { ComponentProps } from "react";
import { join } from "./utils";

export type TextareaProps = ComponentProps<"textarea"> & {
  variant?: string;
  size?: string;
};

export function Textarea({ className, variant = "default", size, ...props }: TextareaProps) {
  return <textarea className={join("ui-textarea", className)} data-variant={variant} data-size={size} {...props} />;
}
