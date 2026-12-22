"use client";

import {
  NavigationMenu as SdkNavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@ui-sdk/react/navigation-menu";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { usePopupContainer } from "./popup";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkNavigationMenu>, "className"> & { className?: string }) {
  return <SdkNavigationMenu className={join("ui-navigation-menu", className)} container={usePopupContainer()} {...props} />;
}

function List({ className, ...props }: Omit<ComponentProps<typeof NavigationMenuList>, "className"> & { className?: string }) {
  return <NavigationMenuList className={join("ui-navigation-menu-list", className)} {...props} />;
}

function Trigger({ className, ...props }: Omit<ComponentProps<typeof NavigationMenuTrigger>, "className"> & { className?: string }) {
  return <NavigationMenuTrigger className={join("ui-navigation-menu-trigger", className)} {...props} />;
}

function Content({ className, ...props }: Omit<ComponentProps<typeof NavigationMenuContent>, "className"> & { className?: string }) {
  return <NavigationMenuContent className={join("ui-navigation-menu-content", className)} {...props} />;
}

type LinkProps = Omit<ComponentProps<typeof NavigationMenuLink>, "className"> & {
  className?: string;
  description?: ReactNode;
};

function Link({ className, description, children, ...props }: LinkProps) {
  return (
    <NavigationMenuLink className={join("ui-navigation-menu-link", className)} {...props}>
      <span className="ui-navigation-menu-title">{children as ReactNode}</span>
      {description ? <span className="ui-navigation-menu-description">{description}</span> : null}
    </NavigationMenuLink>
  );
}

type PopupProps = Omit<ComponentProps<typeof NavigationMenuViewport>, "className"> & {
  className?: string;
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, style, ...props }: PopupProps) {
  return (
    <NavigationMenuViewport
      className={join("ui-navigation-menu-positioner ui-navigation-menu-popup", className)}
      side={side}
      align={align}
      sideOffset={sideOffset}
      style={{ "--side-offset": `${sideOffset}px`, ...(typeof style === "function" ? {} : style) } as CSSProperties}
      {...props}
    />
  );
}

export const NavigationMenu = {
  Root,
  List,
  Item: NavigationMenuItem,
  Trigger,
  Content,
  Link,
  Popup,
};
