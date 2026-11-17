import { Toggle as BaseToggle } from "@base-ui/react/toggle";

export type ToggleProps = Omit<BaseToggle.Props, "className"> & {
  className?: string;
  size?: "small" | "medium" | "large";
  iconOnly?: boolean;
};

export function Toggle({ className, size = "medium", iconOnly = false, ...props }: ToggleProps) {
  return (
    <BaseToggle
      className={className ? `${"ui-toggle"} ${className}` : "ui-toggle"}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      {...props}
    />
  );
}
