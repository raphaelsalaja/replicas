import { Separator as BaseSeparator } from "@base-ui/react/separator";

export function Separator({ className, ...props }: Omit<BaseSeparator.Props, "className"> & { className?: string }) {
  return <BaseSeparator className={className ? `${"ui-separator"} ${className}` : "ui-separator"} {...props} />;
}
