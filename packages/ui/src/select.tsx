"use client";

import {
  Select as SdkSelect,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  type SelectProps,
} from "@ui-sdk/react/select";
import type { ComponentProps, ReactNode } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root<T = string>(props: SelectProps<T>) {
  return <SdkSelect container={usePopupContainer()} {...props} />;
}

function Trigger({
  className,
  variant,
  size,
  ...props
}: Omit<ComponentProps<typeof SelectTrigger>, "className"> & { className?: string; variant?: string; size?: string }) {
  return <SelectTrigger className={join("ui-select-trigger", className)} data-variant={variant} data-size={size} {...props} />;
}

type PopupProps = Omit<ComponentProps<typeof SelectContent>, "className"> & { className?: string };

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, alignItemWithTrigger = false, children, ...props }: PopupProps) {
  return (
    <SelectContent
      className={join("ui-select-popup", className)}
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignItemWithTrigger={alignItemWithTrigger}
      data-align-item={alignItemWithTrigger || undefined}
      {...props}
    >
      <div className="ui-select-list">{children as ReactNode}</div>
    </SelectContent>
  );
}

type ItemProps = Omit<ComponentProps<typeof SelectItem>, "className"> & {
  className?: string;
  shortcut?: ReactNode;
  /** A detail shown after the label, such as the plan beside a billing period. Typing doesn't search it. */
  detail?: ReactNode;
};

function Item({ className, shortcut, detail, children, ...props }: ItemProps) {
  return (
    <SelectItem className={join("ui-select-item", className)} {...props}>
      <SelectItemText className="ui-select-label">{children as ReactNode}</SelectItemText>
      {detail !== undefined ? <span className="ui-select-detail">{detail}</span> : null}
      <SelectItemIndicator className="ui-select-indicator">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </SelectItemIndicator>
      {shortcut !== undefined ? <span className="ui-select-shortcut">{shortcut}</span> : null}
    </SelectItem>
  );
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof SelectSeparator>, "className"> & { className?: string }) {
  return <SelectSeparator className={join("ui-select-separator", className)} {...props} />;
}

export const Select = {
  Root,
  Trigger,
  Value: SelectValue,
  Popup,
  Item,
  Separator,
};
