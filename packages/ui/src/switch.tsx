import { Switch as BaseSwitch } from "@base-ui/react/switch";

export function Switch({ className, ...props }: Omit<BaseSwitch.Root.Props, "className"> & { className?: string }) {
  return (
    <BaseSwitch.Root className={className ? `${"ui-switch"} ${className}` : "ui-switch"} {...props}>
      <BaseSwitch.Thumb className="ui-switch-thumb" />
    </BaseSwitch.Root>
  );
}
