import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { Menu } from "./menu";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Trigger({ className, ...props }: Omit<BaseContextMenu.Trigger.Props, "className"> & { className?: string }) {
  return <BaseContextMenu.Trigger className={join("ui-context-menu-trigger", className)} {...props} />;
}

function Popup({ className, ...props }: Omit<BaseContextMenu.Popup.Props, "className"> & { className?: string }) {
  return (
    <BaseContextMenu.Portal container={usePortalContainer()}>
      <BaseContextMenu.Positioner className="ui-menu-positioner">
        <BaseContextMenu.Popup className={join("ui-menu-popup", className)} {...props} />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}

export const ContextMenu = {
  Root: BaseContextMenu.Root,
  Trigger,
  Popup,
  Item: Menu.Item,
  Separator: Menu.Separator,
  Shortcut: Menu.Shortcut,
};
