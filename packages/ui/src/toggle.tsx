import { Toggle as SdkToggle } from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";
import { join } from "./utils";

export type ToggleProps = Omit<ComponentProps<typeof SdkToggle>, "className"> & {
  className?: string;
  variant?: string;
  size?: string;
  iconOnly?: boolean;
};

export function Toggle({ className, variant, size = "medium", iconOnly = false, ...props }: ToggleProps) {
  return (
    <SdkToggle
      className={join("ui-toggle", className)}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      data-label={typeof props.children === "string" ? props.children : undefined}
      {...props}
    />
  );
}
