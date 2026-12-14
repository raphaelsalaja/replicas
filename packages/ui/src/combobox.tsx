"use client";

import {
  Combobox as SdkCombobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  type ComboboxProps,
} from "@ui-sdk/react/combobox";
import type { ComponentProps, ReactNode } from "react";
import { ItemsProvider, ListItems } from "./items";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root<T = string>({ items, children, ...props }: ComboboxProps<T>) {
  return (
    <SdkCombobox container={usePopupContainer()} items={items} {...props}>
      <ItemsProvider items={items as readonly unknown[] | undefined}>{children}</ItemsProvider>
    </SdkCombobox>
  );
}

function Trigger({ className, ...props }: Omit<ComponentProps<typeof ComboboxTrigger>, "className"> & { className?: string }) {
  return <ComboboxTrigger className={join("ui-combobox-trigger", className)} {...props} />;
}

type PopupProps = Omit<ComponentProps<typeof ComboboxContent>, "className"> & { className?: string };

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return <ComboboxContent className={join("ui-combobox-popup", className)} side={side} align={align} sideOffset={sideOffset} {...props} />;
}

function Input({ className, ...props }: Omit<ComponentProps<typeof ComboboxInput>, "className"> & { className?: string }) {
  return <ComboboxInput className={join("ui-combobox-input", className)} {...props} />;
}

function List({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof ComboboxList>, "className" | "children"> & {
  className?: string;
  children?: ReactNode | ((item: any) => ReactNode);
}) {
  return (
    <ComboboxList className={join("ui-combobox-list", className)} {...props}>
      <ListItems>{children}</ListItems>
    </ComboboxList>
  );
}

type ItemProps = Omit<ComponentProps<typeof ComboboxItem>, "className"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <ComboboxItem className={join("ui-combobox-item", className)} {...props}>
      <span className="ui-combobox-label">{children as ReactNode}</span>
      <ComboboxItemIndicator className="ui-combobox-indicator">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </ComboboxItemIndicator>
      {shortcut !== undefined ? <span className="ui-combobox-shortcut">{shortcut}</span> : null}
    </ComboboxItem>
  );
}

function Empty({ className, ...props }: Omit<ComponentProps<typeof ComboboxEmpty>, "className"> & { className?: string }) {
  return <ComboboxEmpty className={join("ui-combobox-empty", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof ComboboxSeparator>, "className"> & { className?: string }) {
  return <ComboboxSeparator className={join("ui-combobox-separator", className)} {...props} />;
}

export const Combobox = {
  Root,
  Trigger,
  Value: ComboboxValue,
  Popup,
  Input,
  List,
  Item,
  Empty,
  Separator,
};
