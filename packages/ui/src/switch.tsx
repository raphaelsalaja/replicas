import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { join } from "./utils";

export function Switch({
  className,
  size,
  ...props
}: Omit<BaseSwitch.Root.Props, "className"> & { className?: string; size?: string }) {
  return (
    <BaseSwitch.Root className={join("ui-switch", className)} data-size={size} {...props}>
      <BaseSwitch.Thumb className="ui-switch-thumb" />
    </BaseSwitch.Root>
  );
}
