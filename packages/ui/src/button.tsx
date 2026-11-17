import { Button as BaseButton } from "@base-ui/react/button";

export type ButtonProps = Omit<BaseButton.Props, "className"> & {
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "small" | "medium" | "large";
  iconOnly?: boolean;
};

export function Button({
  className,
  variant = "secondary",
  size = "medium",
  iconOnly = false,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      className={className ? `${"ui-button"} ${className}` : "ui-button"}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      {...props}
    />
  );
}
