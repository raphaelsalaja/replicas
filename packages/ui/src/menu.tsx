import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ComponentProps, ReactNode } from "react";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

type PopupProps = Omit<BaseMenu.Popup.Props, "className"> & {
  className?: string;
  side?: BaseMenu.Positioner.Props["side"];
  align?: BaseMenu.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <BaseMenu.Portal container={usePortalContainer()}>
      <BaseMenu.Positioner className="ui-menu-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BaseMenu.Popup className={join("ui-menu-popup", className)} {...props} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

type ItemProps = Omit<BaseMenu.Item.Props, "className"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <BaseMenu.Item className={join("ui-menu-item", className)} {...props}>
      <span className="ui-menu-label">{children}</span>
      {shortcut ? <span className="ui-menu-shortcut">{shortcut}</span> : null}
    </BaseMenu.Item>
  );
}

function Separator({ className, ...props }: Omit<BaseMenu.Separator.Props, "className"> & { className?: string }) {
  return <BaseMenu.Separator className={join("ui-menu-separator", className)} {...props} />;
}

function Shortcut({ className, ...props }: ComponentProps<"kbd">) {
  return <kbd className={join("ui-menu-key", className)} {...props} />;
}

export const Menu = {
  Root: BaseMenu.Root,
  Trigger: BaseMenu.Trigger,
  Popup,
  Item,
  Separator,
  Shortcut,
};
