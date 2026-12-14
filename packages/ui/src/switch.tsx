import { Switch as SdkSwitch, SwitchThumb } from "@ui-sdk/react/switch";
import type { ComponentProps } from "react";
import { join } from "./utils";

export function Switch({
  className,
  size,
  ...props
}: Omit<ComponentProps<typeof SdkSwitch>, "className"> & { className?: string; size?: string }) {
  return (
    <SdkSwitch className={join("ui-switch", className)} data-size={size} {...props}>
      <SwitchThumb className="ui-switch-thumb" />
    </SdkSwitch>
  );
}
