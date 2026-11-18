import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type { ReactNode } from "react";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Trigger({ className, ...props }: Omit<BaseCombobox.Trigger.Props, "className"> & { className?: string }) {
  return <BaseCombobox.Trigger className={join("ui-combobox-trigger", className)} {...props} />;
}

type PopupProps = Omit<BaseCombobox.Popup.Props, "className"> & {
  className?: string;
  side?: BaseCombobox.Positioner.Props["side"];
  align?: BaseCombobox.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <BaseCombobox.Portal container={usePortalContainer()}>
      <BaseCombobox.Positioner className="ui-combobox-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BaseCombobox.Popup className={join("ui-combobox-popup", className)} {...props} />
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

function Input({ className, ...props }: Omit<BaseCombobox.Input.Props, "className"> & { className?: string }) {
  return <BaseCombobox.Input className={join("ui-combobox-input", className)} {...props} />;
}

function List({ className, ...props }: Omit<BaseCombobox.List.Props, "className"> & { className?: string }) {
  return <BaseCombobox.List className={join("ui-combobox-list", className)} {...props} />;
}

type ItemProps = Omit<BaseCombobox.Item.Props, "className"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <BaseCombobox.Item className={join("ui-combobox-item", className)} {...props}>
      <span className="ui-combobox-label">{children}</span>
      <BaseCombobox.ItemIndicator className="ui-combobox-indicator">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </BaseCombobox.ItemIndicator>
      {shortcut !== undefined ? <span className="ui-combobox-shortcut">{shortcut}</span> : null}
    </BaseCombobox.Item>
  );
}

function Empty({ className, ...props }: Omit<BaseCombobox.Empty.Props, "className"> & { className?: string }) {
  return <BaseCombobox.Empty className={join("ui-combobox-empty", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<BaseCombobox.Separator.Props, "className"> & { className?: string }) {
  return <BaseCombobox.Separator className={join("ui-combobox-separator", className)} {...props} />;
}

export const Combobox = {
  Root: BaseCombobox.Root,
  Trigger,
  Value: BaseCombobox.Value,
  Popup,
  Input,
  List,
  Item,
  Empty,
  Separator,
};
