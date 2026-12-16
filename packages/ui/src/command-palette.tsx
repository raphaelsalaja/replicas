"use client";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTrigger } from "@ui-sdk/react/dialog";
import { createContext, type ComponentProps, type ReactNode, use } from "react";
import { usePopupContainer } from "./popup";
import { join } from "./utils";

const Groups = createContext<readonly { value?: string; items?: readonly unknown[] }[]>([]);
const GroupItems = createContext<readonly unknown[]>([]);

function Root(props: ComponentProps<typeof Dialog>) {
  return <Dialog container={usePopupContainer()} {...props} />;
}

type PopupProps = {
  className?: string;
  label?: string;
  items?: readonly { value?: string; items?: readonly unknown[] }[];
  children?: ReactNode;
};

function Popup({ className, label = "Command palette", items = [], children }: PopupProps) {
  return (
    <>
      <DialogBackdrop className="ui-command-palette-backdrop" />
      <DialogContent className={join("ui-command-palette", className)} aria-label={label}>
        <Groups value={items}>
          <Command>{children}</Command>
        </Groups>
      </DialogContent>
    </>
  );
}

function Input({ className, ...props }: Omit<ComponentProps<typeof CommandInput>, "className"> & { className?: string }) {
  return (
    <div className="ui-command-palette-input-group">
      <svg className="ui-command-palette-search" viewBox="0 0 16 16" fill="none" aria-hidden>
        <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <CommandInput className={join("ui-command-palette-input", className)} {...props} />
    </div>
  );
}

function List({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof CommandList>, "className" | "children"> & {
  className?: string;
  children?: ReactNode | ((group: any) => ReactNode);
}) {
  const groups = use(Groups);
  return (
    <CommandList className={join("ui-command-palette-list", className)} {...props}>
      {typeof children === "function" ? groups.map((group) => children(group)) : children}
    </CommandList>
  );
}

function Group({
  className,
  items = [],
  children,
  ...props
}: Omit<ComponentProps<typeof CommandGroup>, "className"> & {
  className?: string;
  items?: readonly unknown[];
}) {
  return (
    <CommandGroup className={join("ui-command-palette-group", className)} {...props}>
      <GroupItems value={items}>{children as ReactNode}</GroupItems>
    </CommandGroup>
  );
}

function GroupLabel({ className, ...props }: Omit<ComponentProps<typeof CommandGroupLabel>, "className"> & { className?: string }) {
  return <CommandGroupLabel className={join("ui-command-palette-group-label", className)} {...props} />;
}

type ItemValue = { value?: string; label?: string };

type ItemProps = Omit<ComponentProps<typeof CommandItem>, "className" | "value" | "shortcut"> & {
  className?: string;
  value?: string | ItemValue;
  icon?: ReactNode;
  shortcut?: ReactNode;
};

function Item({ className, icon, shortcut, value, children, ...props }: ItemProps) {
  const item = typeof value === "object" && value ? value : undefined;
  return (
    <CommandItem
      className={join("ui-command-palette-item", className)}
      value={item?.value ?? (typeof value === "string" ? value : undefined)}
      label={item?.label}
      {...props}
    >
      {icon !== undefined ? <span className="ui-command-palette-icon">{icon}</span> : null}
      <span className="ui-command-palette-label">{children as ReactNode}</span>
      {shortcut !== undefined ? <span className="ui-command-palette-shortcut">{shortcut}</span> : null}
    </CommandItem>
  );
}

function Empty({ className, ...props }: Omit<ComponentProps<typeof CommandEmpty>, "className"> & { className?: string }) {
  return <CommandEmpty className={join("ui-command-palette-empty", className)} {...props} />;
}

function Footer({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-command-palette-footer", className)} {...props} />;
}

function Collection({ children }: { children?: ReactNode | ((item: any) => ReactNode) }) {
  const items = use(GroupItems);
  if (typeof children !== "function") return children;
  return items.map((item) => children(item));
}

export const CommandPalette = {
  Root,
  Trigger: DialogTrigger,
  Close: DialogClose,
  Popup,
  Input,
  List,
  Group,
  GroupLabel,
  Collection,
  Item,
  Empty,
  Footer,
};
