import { Input as SdkInput, InputGroup as SdkInputGroup } from "@ui-sdk/react/input";
import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, size, ...props }: Omit<ComponentProps<typeof SdkInputGroup>, "className"> & { className?: string; size?: string }) {
  return <SdkInputGroup className={join("ui-input-group", className)} data-size={size} {...props} />;
}

function Addon({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-input-group-addon", className)} {...props} />;
}

function Input({ className, ...props }: Omit<ComponentProps<typeof SdkInput>, "className" | "size"> & { className?: string }) {
  return <SdkInput className={join("ui-input-group-input", className)} {...props} />;
}

export const InputGroup = { Root, Addon, Input };
