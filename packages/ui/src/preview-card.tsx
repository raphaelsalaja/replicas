"use client";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/react/hover-card";
import type { ComponentProps } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root(props: ComponentProps<typeof HoverCard>) {
  return <HoverCard container={usePopupContainer()} {...props} />;
}

function Trigger({ className, ...props }: Omit<ComponentProps<typeof HoverCardTrigger>, "className"> & { className?: string }) {
  return <HoverCardTrigger className={join("ui-preview-card-trigger", className)} {...props} />;
}

type PopupProps = Omit<ComponentProps<typeof HoverCardContent>, "className"> & {
  className?: string;
  side?: ComponentProps<typeof HoverCardContent>["side"];
  align?: ComponentProps<typeof HoverCardContent>["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 8, ...props }: PopupProps) {
  return <HoverCardContent className={join("ui-preview-card-popup", className)} side={side} align={align} sideOffset={sideOffset} {...props} />;
}

export const PreviewCard = {
  Root,
  Trigger,
  Popup,
};
