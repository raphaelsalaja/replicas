import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";

export function CheckboxGroup({ className, ...props }: Omit<BaseCheckboxGroup.Props, "className"> & { className?: string }) {
  return <BaseCheckboxGroup className={className ? `${"ui-checkbox-group-group"} ${className}` : "ui-checkbox-group-group"} {...props} />;
}
