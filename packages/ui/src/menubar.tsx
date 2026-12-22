"use client";

import { Menu as SdkMenu, MenuTrigger } from "@ui-sdk/react/menu";
import { Menubar as SdkMenubar } from "@ui-sdk/react/menubar";
import type { ComponentProps } from "react";
import { Menu } from "./menu";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkMenubar>, "className"> & { className?: string }) {
  return <SdkMenubar className={join("ui-menubar", className)} {...props} />;
}

function MenuRoot(props: ComponentProps<typeof SdkMenu>) {
  return <SdkMenu container={usePopupContainer()} {...props} />;
}

function Trigger({ className, ...props }: Omit<ComponentProps<typeof MenuTrigger>, "className"> & { className?: string }) {
  return <MenuTrigger className={join("ui-menubar-trigger", className)} {...props} />;
}

export const Menubar = {
  Root,
  Menu: MenuRoot,
  Trigger,
  Popup: Menu.Popup,
  Item: Menu.Item,
  Separator: Menu.Separator,
  Shortcut: Menu.Shortcut,
};
