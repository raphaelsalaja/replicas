import { Select as BaseSelect } from "@base-ui/react/select";
import type { ReactNode } from "react";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Trigger({
  className,
  variant,
  size,
  ...props
}: Omit<BaseSelect.Trigger.Props, "className"> & { className?: string; variant?: string; size?: string }) {
  return (
    <BaseSelect.Trigger
      className={join("ui-select-trigger", className)}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
}

type PopupProps = Omit<BaseSelect.Popup.Props, "className"> & {
  className?: string;
  side?: BaseSelect.Positioner.Props["side"];
  align?: BaseSelect.Positioner.Props["align"];
  sideOffset?: number;
  alignItemWithTrigger?: boolean;
};

function Popup({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 4,
  alignItemWithTrigger = false,
  children,
  ...props
}: PopupProps) {
  return (
    <BaseSelect.Portal container={usePortalContainer()}>
      <BaseSelect.Positioner
        className="ui-select-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignItemWithTrigger={alignItemWithTrigger}
      >
        <BaseSelect.Popup className={join("ui-select-popup", className)} {...props}>
          <BaseSelect.List className="ui-select-list">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

type ItemProps = Omit<BaseSelect.Item.Props, "className"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <BaseSelect.Item className={join("ui-select-item", className)} {...props}>
      <BaseSelect.ItemText className="ui-select-label">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="ui-select-indicator">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </BaseSelect.ItemIndicator>
      {shortcut !== undefined ? <span className="ui-select-shortcut">{shortcut}</span> : null}
    </BaseSelect.Item>
  );
}

function Separator({ className, ...props }: Omit<BaseSelect.Separator.Props, "className"> & { className?: string }) {
  return <BaseSelect.Separator className={join("ui-select-separator", className)} {...props} />;
}

export const Select = {
  Root: BaseSelect.Root,
  Trigger,
  Value: BaseSelect.Value,
  Popup,
  Item,
  Separator,
};
