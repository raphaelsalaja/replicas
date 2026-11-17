import type { ComponentProps } from "react";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return <kbd className={className ? `${"ui-kbd"} ${className}` : "ui-kbd"} {...props} />;
}
