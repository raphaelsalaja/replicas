"use client";

import { Menu as SdkMenu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@ui-sdk/react/menu";
import type { ComponentProps, ReactNode } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root(props: ComponentProps<typeof SdkMenu>) {
  return <SdkMenu container={usePopupContainer()} {...props} />;
}

type PopupProps = Omit<ComponentProps<typeof MenuContent>, "className"> & {
  className?: string;
  side?: ComponentProps<typeof MenuContent>["side"];
  align?: ComponentProps<typeof MenuContent>["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return <MenuContent className={join("ui-menu-popup", className)} side={side} align={align} sideOffset={sideOffset} {...props} />;
}

type ItemProps = Omit<ComponentProps<typeof MenuItem>, "className" | "shortcut"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <MenuItem className={join("ui-menu-item", className)} {...props}>
      <span className="ui-menu-label">{children as ReactNode}</span>
      {shortcut ? <span className="ui-menu-shortcut">{shortcut}</span> : null}
    </MenuItem>
  );
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof MenuSeparator>, "className"> & { className?: string }) {
  return <MenuSeparator className={join("ui-menu-separator", className)} {...props} />;
}

function Shortcut({ className, ...props }: ComponentProps<"kbd">) {
  return <kbd className={join("ui-menu-key", className)} {...props} />;
}

function LinkItem({
  className,
  href,
  children,
  ...props
}: Omit<ComponentProps<typeof MenuItem>, "className" | "shortcut"> & { className?: string; href: string }) {
  return (
    <MenuItem className={join("ui-menu-item", className)} render={<a href={href} />} {...props}>
      <span className="ui-menu-label">{children as ReactNode}</span>
    </MenuItem>
  );
}

export const Menu = {
  Root,
  Trigger: MenuTrigger,
  Popup,
  Item,
  LinkItem,
  Separator,
  Shortcut,
};
