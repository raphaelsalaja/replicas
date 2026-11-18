import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import type { CSSProperties, ReactNode } from "react";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseNavigationMenu.Root.Props, "className"> & { className?: string }) {
  return <BaseNavigationMenu.Root className={join("ui-navigation-menu", className)} {...props} />;
}

function List({ className, ...props }: Omit<BaseNavigationMenu.List.Props, "className"> & { className?: string }) {
  return <BaseNavigationMenu.List className={join("ui-navigation-menu-list", className)} {...props} />;
}

function Trigger({
  className,
  ...props
}: Omit<BaseNavigationMenu.Trigger.Props, "className"> & { className?: string }) {
  return <BaseNavigationMenu.Trigger className={join("ui-navigation-menu-trigger", className)} {...props} />;
}

function Content({
  className,
  ...props
}: Omit<BaseNavigationMenu.Content.Props, "className"> & { className?: string }) {
  return <BaseNavigationMenu.Content className={join("ui-navigation-menu-content", className)} {...props} />;
}

type LinkProps = Omit<BaseNavigationMenu.Link.Props, "className"> & {
  className?: string;
  description?: ReactNode;
};

function Link({ className, description, children, ...props }: LinkProps) {
  return (
    <BaseNavigationMenu.Link className={join("ui-navigation-menu-link", className)} {...props}>
      <span className="ui-navigation-menu-title">{children}</span>
      {description ? <span className="ui-navigation-menu-description">{description}</span> : null}
    </BaseNavigationMenu.Link>
  );
}

type PopupProps = Omit<BaseNavigationMenu.Popup.Props, "className"> & {
  className?: string;
  side?: BaseNavigationMenu.Positioner.Props["side"];
  align?: BaseNavigationMenu.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <BaseNavigationMenu.Portal container={usePortalContainer()}>
      <BaseNavigationMenu.Positioner
        className="ui-navigation-menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        style={{ "--side-offset": `${sideOffset}px` } as CSSProperties}
      >
        <BaseNavigationMenu.Popup className={join("ui-navigation-menu-popup", className)} {...props}>
          <BaseNavigationMenu.Viewport className="ui-navigation-menu-viewport" />
        </BaseNavigationMenu.Popup>
      </BaseNavigationMenu.Positioner>
    </BaseNavigationMenu.Portal>
  );
}

export const NavigationMenu = {
  Root,
  List,
  Item: BaseNavigationMenu.Item,
  Trigger,
  Content,
  Link,
  Popup,
};
