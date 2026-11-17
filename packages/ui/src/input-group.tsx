import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, size, ...props }: ComponentProps<"div"> & { size?: string }) {
  return <div className={join("ui-input-group", className)} data-size={size} {...props} />;
}

function Addon({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-input-group-addon", className)} {...props} />;
}

function Input({ className, ...props }: Omit<BaseInput.Props, "className"> & { className?: string }) {
  return <BaseInput className={join("ui-input-group-input", className)} {...props} />;
}

export const InputGroup = { Root, Addon, Input };
