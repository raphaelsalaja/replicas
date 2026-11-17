import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseToolbar.Root.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Root className={join("ui-toolbar", className)} {...props} />;
}

function Group({ className, ...props }: Omit<BaseToolbar.Group.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Group className={join("ui-toolbar-group", className)} {...props} />;
}

function Button({ className, ...props }: Omit<BaseToolbar.Button.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Button className={join("ui-toolbar-button", className)} {...props} />;
}

function Link({ className, ...props }: Omit<BaseToolbar.Link.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Link className={join("ui-toolbar-button", className)} {...props} />;
}

function Input({ className, ...props }: Omit<BaseToolbar.Input.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Input className={join("ui-toolbar-input", className)} {...props} />;
}

function Separator({ className, ...props }: Omit<BaseToolbar.Separator.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Separator className={join("ui-toolbar-separator", className)} {...props} />;
}

export const Toolbar = {
  Root,
  Group,
  Button,
  Link,
  Input,
  Separator,
};
