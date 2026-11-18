import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import type { ReactNode } from "react";
import { usePortalContainer } from "./portal";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Input({ className, ...props }: Omit<BaseAutocomplete.Input.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.Input className={join("ui-autocomplete-input", className)} {...props} />;
}

type PopupProps = Omit<BaseAutocomplete.Popup.Props, "className"> & {
  className?: string;
  side?: BaseAutocomplete.Positioner.Props["side"];
  align?: BaseAutocomplete.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <BaseAutocomplete.Portal container={usePortalContainer()}>
      <BaseAutocomplete.Positioner className="ui-autocomplete-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BaseAutocomplete.Popup className={join("ui-autocomplete-popup", className)} {...props} />
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  );
}

function List({ className, ...props }: Omit<BaseAutocomplete.List.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.List className={join("ui-autocomplete-list", className)} {...props} />;
}

type ItemProps = Omit<BaseAutocomplete.Item.Props, "className"> & {
  className?: string;
  shortcut?: ReactNode;
};

function Item({ className, shortcut, children, ...props }: ItemProps) {
  return (
    <BaseAutocomplete.Item className={join("ui-autocomplete-item", className)} {...props}>
      <span className="ui-autocomplete-label">{children}</span>
      {shortcut !== undefined ? <span className="ui-autocomplete-shortcut">{shortcut}</span> : null}
    </BaseAutocomplete.Item>
  );
}

function Empty({ className, ...props }: Omit<BaseAutocomplete.Empty.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.Empty className={join("ui-autocomplete-empty", className)} {...props} />;
}

function Separator({
  className,
  ...props
}: Omit<BaseAutocomplete.Separator.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.Separator className={join("ui-autocomplete-separator", className)} {...props} />;
}

export const Autocomplete = {
  Root: BaseAutocomplete.Root,
  Input,
  Popup,
  List,
  Item,
  Empty,
  Separator,
};
