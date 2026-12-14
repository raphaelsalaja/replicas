import { Textarea as SdkTextarea } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";
import { join } from "./utils";

export type TextareaProps = Omit<ComponentProps<typeof SdkTextarea>, "className" | "size"> & {
  className?: string;
  variant?: string;
  size?: string;
};

export function Textarea({ className, variant = "default", size, ...props }: TextareaProps) {
  return <SdkTextarea className={join("ui-textarea", className)} data-variant={variant} data-size={size} {...props} />;
}
