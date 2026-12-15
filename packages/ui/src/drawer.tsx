"use client";

import {
  Drawer as SdkDrawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/react/drawer";
import type { ComponentProps } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type RootProps = ComponentProps<typeof SdkDrawer> & { swipeDirection?: "left" | "right" | "up" | "down" };

function Root({ swipeDirection = "right", side, ...props }: RootProps) {
  const edge = side ?? (swipeDirection === "up" ? "top" : swipeDirection === "down" ? "bottom" : swipeDirection);
  return <SdkDrawer container={usePopupContainer()} side={edge} {...props} />;
}

function Popup({ className, children, ...props }: Omit<ComponentProps<typeof DrawerContent>, "className"> & { className?: string }) {
  return (
    <>
      <DrawerBackdrop className="ui-drawer-backdrop" />
      <DrawerContent className={join("ui-drawer-popup", className)} {...props}>
        {children}
      </DrawerContent>
    </>
  );
}

function SheetContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-drawer-content", className)} {...props} />;
}

function Title({ className, ...props }: Omit<ComponentProps<typeof DrawerTitle>, "className"> & { className?: string }) {
  return <DrawerTitle className={join("ui-drawer-title", className)} {...props} />;
}

function Description({ className, ...props }: Omit<ComponentProps<typeof DrawerDescription>, "className"> & { className?: string }) {
  return <DrawerDescription className={join("ui-drawer-description", className)} {...props} />;
}

export const Drawer = {
  Root,
  Trigger: DrawerTrigger,
  Close: DrawerClose,
  Content: SheetContent,
  Description,
  Popup,
  Title,
};
