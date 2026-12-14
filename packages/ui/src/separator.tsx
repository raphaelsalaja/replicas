import { Separator as SdkSeparator } from "@ui-sdk/react/separator";
import type { ComponentProps } from "react";

export function Separator({ className, ...props }: Omit<ComponentProps<typeof SdkSeparator>, "className"> & { className?: string }) {
  return <SdkSeparator className={className ? `ui-separator ${className}` : "ui-separator"} {...props} />;
}
