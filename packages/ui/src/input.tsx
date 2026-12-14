import { Input as SdkInput } from "@ui-sdk/react/input";
import type { ComponentProps } from "react";
import { join } from "./utils";

export type InputProps = Omit<ComponentProps<typeof SdkInput>, "className" | "size"> & {
  className?: string;
  variant?: string;
  size?: string;
};

export function Input({ className, variant = "default", size, ...props }: InputProps) {
  return <SdkInput className={join("ui-input", className)} data-variant={variant} data-size={size} {...props} />;
}
