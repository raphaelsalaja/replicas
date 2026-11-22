import type { ComponentProps, ElementType } from "react";
import { join } from "./utils";

export type ShimmerProps = ComponentProps<"span"> & {
  as?: ElementType;
};

export function Shimmer({ as: Component = "span", className, ...props }: ShimmerProps) {
  return <Component className={join("ui-shimmer", className)} {...props} />;
}
