import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { join } from "./utils";

export function ToggleGroup({
  className,
  variant,
  size,
  ...props
}: Omit<BaseToggleGroup.Props, "className"> & { className?: string; variant?: string; size?: string }) {
  return (
    <BaseToggleGroup
      className={join("ui-toggle-group-group", className)}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
}
