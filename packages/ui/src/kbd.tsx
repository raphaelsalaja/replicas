import type { ComponentProps } from "react";
import { join } from "./utils";

export function Kbd({ className, variant, size, ...props }: ComponentProps<"kbd"> & { variant?: string; size?: string }) {
  return (
    <kbd
      className={join("ui-kbd", className)}
      data-variant={variant}
      data-size={size}
      data-word={(typeof props.children === "string" && /^[a-z]{2,}$/i.test(props.children)) || undefined}
      {...props}
    />
  );
}
