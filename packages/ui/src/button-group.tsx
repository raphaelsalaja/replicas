import type { ComponentProps } from "react";
import { join } from "./utils";

export type ButtonGroupProps = ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
  variant?: string;
};

export function ButtonGroup({ className, orientation = "horizontal", variant, ...props }: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={join("ui-button-group", className)}
      data-orientation={orientation}
      data-variant={variant}
      {...props}
    />
  );
}
