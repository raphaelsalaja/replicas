import type { ComponentProps, ElementType } from "react";
import { join } from "./utils";

export type TextProps = ComponentProps<"p"> & {
  as?: ElementType;
  variant?: string;
  tone?: string;
};

export function Text({ as: Element = "p", className, variant = "body", tone, ...props }: TextProps) {
  return <Element className={join("ui-text", className)} data-variant={variant} data-tone={tone} {...props} />;
}
