"use client";

import { Menu as SdkMenu, MenuContent, MenuContextTrigger } from "@ui-sdk/react/menu";
import type { ComponentProps } from "react";
import { Menu } from "./menu";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root(props: ComponentProps<typeof SdkMenu>) {
  return <SdkMenu container={usePopupContainer()} {...props} />;
}

function Trigger({ className, ...props }: Omit<ComponentProps<typeof MenuContextTrigger>, "className"> & { className?: string }) {
  return <MenuContextTrigger className={join("ui-context-menu-trigger", className)} {...props} />;
}

function Popup({ className, ...props }: Omit<ComponentProps<typeof MenuContent>, "className"> & { className?: string }) {
  return <MenuContent className={join("ui-menu-popup ui-context-menu-popup", className)} {...props} />;
}

export const ContextMenu = {
  Root,
  Trigger,
  Popup,
  Item: Menu.Item,
  Separator: Menu.Separator,
  Shortcut: Menu.Shortcut,
};
