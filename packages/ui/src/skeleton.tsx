import type { ComponentProps, CSSProperties } from "react";
import { join } from "./utils";

export type SkeletonProps = ComponentProps<"span"> & {
  variant?: string;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
};

export function Skeleton({ className, variant = "text", width, height, style, ...props }: SkeletonProps) {
  return (
    <span
      aria-hidden
      className={join("ui-skeleton", className)}
      data-variant={variant}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}
