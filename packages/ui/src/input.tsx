import { Input as BaseInput } from "@base-ui/react/input";
import { join } from "./utils";

export type InputProps = Omit<BaseInput.Props, "className" | "size"> & {
  className?: string;
  variant?: string;
  size?: string;
};

export function Input({ className, variant = "default", size, ...props }: InputProps) {
  return <BaseInput className={join("ui-input", className)} data-variant={variant} data-size={size} {...props} />;
}
