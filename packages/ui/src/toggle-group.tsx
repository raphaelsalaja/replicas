import { ToggleGroup as SdkToggleGroup } from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";
import { join } from "./utils";

export function ToggleGroup({
  className,
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof SdkToggleGroup>, "className"> & { className?: string; variant?: string; size?: string }) {
  return (
    <SdkToggleGroup className={join("ui-toggle-group-group", className)} data-variant={variant} data-size={size} {...props} />
  );
}
