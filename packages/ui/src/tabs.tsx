import { Tabs as BaseTabs } from "@base-ui/react/tabs";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function List({
  className,
  variant,
  size,
  ...props
}: Omit<BaseTabs.List.Props, "className"> & { className?: string; variant?: string; size?: string }) {
  return <BaseTabs.List className={join("ui-tabs-list", className)} data-variant={variant} data-size={size} {...props} />;
}

function Tab({ className, ...props }: Omit<BaseTabs.Tab.Props, "className"> & { className?: string }) {
  return <BaseTabs.Tab className={join("ui-tabs-tab", className)} {...props} />;
}

function Panel({ className, ...props }: Omit<BaseTabs.Panel.Props, "className"> & { className?: string }) {
  return <BaseTabs.Panel className={join("ui-tabs-panel", className)} {...props} />;
}

export const Tabs = {
  Root: BaseTabs.Root,
  List,
  Tab,
  Panel,
};
