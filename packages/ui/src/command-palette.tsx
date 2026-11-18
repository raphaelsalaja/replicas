import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps, ReactNode } from "react";
import { usePortalContainer } from "./portal";
import { join } from "./utils";

type PopupProps = Omit<BaseAutocomplete.Root.Props<unknown>, "open" | "inline" | "children"> & {
  className?: string;
  label?: string;
  children?: ReactNode;
};

function Popup({ className, label = "Command palette", children, ...props }: PopupProps) {
  return (
    <BaseDialog.Portal container={usePortalContainer()}>
      <BaseDialog.Backdrop className="ui-command-palette-backdrop" />
      <BaseDialog.Viewport className="ui-command-palette-viewport">
        <BaseDialog.Popup className={join("ui-command-palette", className)} aria-label={label}>
          <BaseAutocomplete.Root open inline autoHighlight="always" keepHighlight {...props}>
            {children}
          </BaseAutocomplete.Root>
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

function Input({ className, ...props }: Omit<BaseAutocomplete.Input.Props, "className"> & { className?: string }) {
  return (
    <BaseAutocomplete.InputGroup className="ui-command-palette-input-group">
      <svg className="ui-command-palette-search" viewBox="0 0 16 16" fill="none" aria-hidden>
        <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <BaseAutocomplete.Input className={join("ui-command-palette-input", className)} {...props} />
    </BaseAutocomplete.InputGroup>
  );
}

function List({ className, ...props }: Omit<BaseAutocomplete.List.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.List className={join("ui-command-palette-list", className)} {...props} />;
}

function Group({ className, ...props }: Omit<BaseAutocomplete.Group.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.Group className={join("ui-command-palette-group", className)} {...props} />;
}

function GroupLabel({
  className,
  ...props
}: Omit<BaseAutocomplete.GroupLabel.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.GroupLabel className={join("ui-command-palette-group-label", className)} {...props} />;
}

type ItemProps = Omit<BaseAutocomplete.Item.Props, "className"> & {
  className?: string;
  icon?: ReactNode;
  shortcut?: ReactNode;
};

function Item({ className, icon, shortcut, children, ...props }: ItemProps) {
  return (
    <BaseAutocomplete.Item className={join("ui-command-palette-item", className)} {...props}>
      {icon !== undefined ? <span className="ui-command-palette-icon">{icon}</span> : null}
      <span className="ui-command-palette-label">{children}</span>
      {shortcut !== undefined ? <span className="ui-command-palette-shortcut">{shortcut}</span> : null}
    </BaseAutocomplete.Item>
  );
}

function Empty({ className, ...props }: Omit<BaseAutocomplete.Empty.Props, "className"> & { className?: string }) {
  return <BaseAutocomplete.Empty className={join("ui-command-palette-empty", className)} {...props} />;
}

function Footer({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-command-palette-footer", className)} {...props} />;
}

export const CommandPalette = {
  Root: BaseDialog.Root,
  Trigger: BaseDialog.Trigger,
  Close: BaseDialog.Close,
  Popup,
  Input,
  List,
  Group,
  GroupLabel,
  Collection: BaseAutocomplete.Collection,
  Item,
  Empty,
  Footer,
};
