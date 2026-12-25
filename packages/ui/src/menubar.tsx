"use client";

import { MenuTrigger } from "@ui-sdk/react/menu";
import { Menubar as SdkMenubar } from "@ui-sdk/react/menubar";
import type { ComponentProps } from "react";
import { Menu } from "./menu";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkMenubar>, "className"> & { className?: string }) {
  return <SdkMenubar className={join("ui-menubar", className)} {...props} />;
}

function Trigger({ className, ...props }: Omit<ComponentProps<typeof MenuTrigger>, "className"> & { className?: string }) {
  return <MenuTrigger className={join("ui-menubar-trigger", className)} {...props} />;
}

export const Menubar = {
  Root,
  Menu: Menu.Root,
  Trigger,
  Popup: Menu.Popup,
  Item: Menu.Item,
  Separator: Menu.Separator,
  Shortcut: Menu.Shortcut,
};
