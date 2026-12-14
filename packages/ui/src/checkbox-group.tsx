import { CheckboxGroup as SdkCheckboxGroup } from "@ui-sdk/react/checkbox";
import type { ComponentProps } from "react";

export function CheckboxGroup({
  className,
  ...props
}: Omit<ComponentProps<typeof SdkCheckboxGroup>, "className"> & { className?: string }) {
  return <SdkCheckboxGroup className={className ? `ui-checkbox-group-group ${className}` : "ui-checkbox-group-group"} {...props} />;
}
