import { Button as BaseButton } from "@base-ui/react/button";
import styles from "./button.module.css";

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
      className={className ? `${styles.button} ${className}` : styles.button}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      {...props}
    />
  );
}
