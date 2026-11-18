import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ReactElement, ReactNode } from "react";
import { Kbd } from "./kbd";
import { usePortalContainer } from "./portal";

export const TooltipProvider = BaseTooltip.Provider;

type TooltipProps = {
  children: ReactElement;
  content: ReactNode;
  shortcut?: string;
  side?: BaseTooltip.Positioner.Props["side"];
};

export function Tooltip({ children, content, shortcut, side = "bottom" }: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal container={usePortalContainer()}>
        <BaseTooltip.Positioner side={side} sideOffset={8}>
          <BaseTooltip.Popup className="ui-tooltip-popup">
            <span className="ui-tooltip-label">{content}</span>
            {shortcut ? <Kbd>{shortcut}</Kbd> : null}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
