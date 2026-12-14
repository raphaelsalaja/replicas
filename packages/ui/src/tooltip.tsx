"use client";

import { Tooltip as SdkTooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";
import type { ReactElement, ReactNode } from "react";
import { Kbd } from "./kbd";
import { usePopupContainer } from "./popup";

export function TooltipProvider({ children }: { children: ReactNode }) {
  return children;
}

type TooltipProps = {
  children: ReactElement;
  content: ReactNode;
  shortcut?: string;
  side?: "top" | "bottom" | "left" | "right";
};

export function Tooltip({ children, content, shortcut, side = "bottom" }: TooltipProps) {
  return (
    <SdkTooltip container={usePopupContainer()}>
      <TooltipTrigger render={children} />
      <TooltipContent className="ui-tooltip-popup" side={side} sideOffset={8}>
        <span className="ui-tooltip-label">{content}</span>
        {shortcut ? <Kbd>{shortcut}</Kbd> : null}
      </TooltipContent>
    </SdkTooltip>
  );
}
