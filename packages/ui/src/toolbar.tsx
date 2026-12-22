import { Toolbar as SdkToolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "@ui-sdk/react/toolbar";
import type { ComponentProps } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<ComponentProps<typeof SdkToolbar>, "className"> & { className?: string }) {
  return <SdkToolbar className={join("ui-toolbar", className)} {...props} />;
}

function Group({ className, ...props }: Omit<ComponentProps<typeof ToolbarGroup>, "className"> & { className?: string }) {
  return <ToolbarGroup className={join("ui-toolbar-group", className)} {...props} />;
}

function Button({ className, ...props }: Omit<ComponentProps<typeof ToolbarButton>, "className"> & { className?: string }) {
  return <ToolbarButton className={join("ui-toolbar-button", className)} {...props} />;
}

function Link({ className, ...props }: Omit<ComponentProps<typeof ToolbarLink>, "className"> & { className?: string }) {
  return <ToolbarLink className={join("ui-toolbar-button", className)} {...props} />;
}

function Input({ className, ...props }: Omit<ComponentProps<typeof ToolbarInput>, "className"> & { className?: string }) {
  return <ToolbarInput className={join("ui-toolbar-input", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof ToolbarSeparator>, "className"> & { className?: string }) {
  return <ToolbarSeparator className={join("ui-toolbar-separator", className)} {...props} />;
}

export const Toolbar = {
  Root,
  Group,
  Button,
  Link,
  Input,
  Separator,
};
