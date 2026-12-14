"use client";

import { Popover as SdkPopover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@ui-sdk/react/popover";
import type { ComponentProps } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root(props: ComponentProps<typeof SdkPopover>) {
  return <SdkPopover container={usePopupContainer()} {...props} />;
}

type PopupProps = Omit<ComponentProps<typeof PopoverContent>, "className"> & {
  className?: string;
  side?: ComponentProps<typeof PopoverContent>["side"];
  align?: ComponentProps<typeof PopoverContent>["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <PopoverContent
      className={join("ui-popover-popup", className)}
      side={side}
      align={align}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function Title({ className, ...props }: Omit<ComponentProps<typeof PopoverTitle>, "className"> & { className?: string }) {
  return <PopoverTitle className={join("ui-popover-title", className)} {...props} />;
}

function Description({ className, ...props }: Omit<ComponentProps<typeof PopoverDescription>, "className"> & { className?: string }) {
  return <PopoverDescription className={join("ui-popover-description", className)} {...props} />;
}

export const Popover = {
  Root,
  Trigger: PopoverTrigger,
  Close: PopoverClose,
  Popup,
  Title,
  Description,
};
