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
import { type ComponentProps, useEffect, useState } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type RootProps = ComponentProps<typeof SdkDrawer> & { swipeDirection?: "left" | "right" | "up" | "down" };

/** A style sets its own spring with `--drawer-response` and `--drawer-damping`. Without them the kit's spring stays. */
function useSpring(container: ReturnType<typeof usePopupContainer>) {
  const [spring, setSpring] = useState<RootProps["physics"]>();

  useEffect(() => {
    const styles = getComputedStyle(container instanceof Element ? container : document.documentElement);
    const response = parseFloat(styles.getPropertyValue("--drawer-response"));
    const dampingRatio = parseFloat(styles.getPropertyValue("--drawer-damping"));
    setSpring(response && dampingRatio ? { response, dampingRatio } : undefined);
  }, [container]);

  return spring;
}

function Root({ swipeDirection = "right", side, ...props }: RootProps) {
  const edge = side ?? (swipeDirection === "up" ? "top" : swipeDirection === "down" ? "bottom" : swipeDirection);
  const container = usePopupContainer();
  const spring = useSpring(container);
  return <SdkDrawer container={container} side={edge} physics={spring} {...props} />;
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
