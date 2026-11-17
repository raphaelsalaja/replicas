import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";

export function ToggleGroup({
  className,
  ...props
}: Omit<BaseToggleGroup.Props, "className"> & { className?: string }) {
  return <BaseToggleGroup className={className ? `${"ui-toggle-group-group"} ${className}` : "ui-toggle-group-group"} {...props} />;
}
