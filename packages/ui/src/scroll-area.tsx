"use client";

import {
  ScrollArea as SdkScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import type { ComponentProps } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkScrollArea>, "className"> & { className?: string }) {
  return <SdkScrollArea className={join("ui-scroll-area", className)} {...props} />;
}

function Viewport({ className, ...props }: Omit<ComponentProps<typeof ScrollAreaViewport>, "className"> & { className?: string }) {
  return <ScrollAreaViewport className={join("ui-scroll-area-viewport", className)} {...props} />;
}

function Scrollbar({
  className,
  ...props
}: Omit<ComponentProps<typeof ScrollAreaScrollbar>, "className" | "children"> & { className?: string }) {
  return (
    <ScrollAreaScrollbar className={join("ui-scroll-area-scrollbar", className)} {...props}>
      <ScrollAreaThumb className="ui-scroll-area-thumb" />
    </ScrollAreaScrollbar>
  );
}

export const ScrollArea = {
  Root,
  Viewport,
  Content: ScrollAreaContent,
  Scrollbar,
  Corner: ScrollAreaCorner,
};
