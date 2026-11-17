import { Input as BaseInput } from "@base-ui/react/input";

export type InputProps = Omit<BaseInput.Props, "className"> & {
  className?: string;
  variant?: "default" | "title" | "description";
};

export function Input({ className, variant = "default", ...props }: InputProps) {
  return (
    <BaseInput
      className={className ? `${"ui-input"} ${className}` : "ui-input"}
      data-variant={variant}
      {...props}
    />
  );
}
