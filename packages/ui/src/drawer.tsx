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
import { flushSync } from "react-dom";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type RootProps = ComponentProps<typeof SdkDrawer>;

/** A style sets its own spring with `--drawer-response` and `--drawer-damping`. Without them the kit's spring stays. */
function springOf(element: Element): RootProps["physics"] {
  const styles = getComputedStyle(element);
  const response = parseFloat(styles.getPropertyValue("--drawer-response"));
  const dampingRatio = parseFloat(styles.getPropertyValue("--drawer-damping"));
  return response && dampingRatio ? { response, dampingRatio } : undefined;
}

function Root({ side = "right", onOpenChange, ...props }: RootProps) {
  const container = usePopupContainer();
  const [spring, setSpring] = useState<RootProps["physics"]>();
  const readSpring = (target?: EventTarget | null) => {
    const element = [container, target].find((item) => item instanceof Element);
    setSpring(springOf(element ?? document.documentElement));
  };

  useEffect(() => readSpring(), [container]);

  return (
    <SdkDrawer
      container={container}
      side={side}
      physics={spring}
      onOpenChange={(open, details) => {
        // The trigger may be the first thing here that sits inside the style. The kit reads the spring before the next render.
        if (open) flushSync(() => readSpring(details.event?.target));
        onOpenChange?.(open, details);
      }}
      {...props}
    />
  );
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
