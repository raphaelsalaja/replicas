import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { join } from "./utils";

export type ToggleProps = Omit<BaseToggle.Props, "className"> & {
  className?: string;
  variant?: string;
  size?: string;
  iconOnly?: boolean;
};

export function Toggle({ className, variant, size = "medium", iconOnly = false, ...props }: ToggleProps) {
  return (
    <BaseToggle
      className={join("ui-toggle", className)}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      {...props}
    />
  );
}
