import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { Menu } from "./menu";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseMenubar.Props, "className"> & { className?: string }) {
  return <BaseMenubar className={join("ui-menubar", className)} {...props} />;
}

function Trigger({ className, ...props }: Omit<BaseMenu.Trigger.Props, "className"> & { className?: string }) {
  return <BaseMenu.Trigger className={join("ui-menubar-trigger", className)} {...props} />;
}

export const Menubar = {
  Root,
  Menu: BaseMenu.Root,
  Trigger,
  Popup: Menu.Popup,
  Item: Menu.Item,
  Separator: Menu.Separator,
  Shortcut: Menu.Shortcut,
};
