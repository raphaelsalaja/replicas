import { Tabs as SdkTabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import type { ComponentProps, ReactNode } from "react";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function List({
  className,
  variant,
  size,
  children,
  ...props
}: Omit<ComponentProps<typeof TabsList>, "className"> & { className?: string; variant?: string; size?: string }) {
  return (
    <TabsList className={join("ui-tabs-list", className)} data-variant={variant} data-size={size} {...props}>
      {children as ReactNode}
      {/* Only a style whose marker slides between tabs shows this. */}
      <TabsIndicator className="ui-tabs-indicator" style={{ display: "none" }} />
    </TabsList>
  );
}

function Tab({ className, ...props }: Omit<ComponentProps<typeof TabsTab>, "className"> & { className?: string }) {
  return <TabsTab className={join("ui-tabs-tab", className)} {...props} />;
}

function Panel({ className, ...props }: Omit<ComponentProps<typeof TabsPanel>, "className"> & { className?: string }) {
  return <TabsPanel className={join("ui-tabs-panel", className)} {...props} />;
}

export const Tabs = {
  Root: SdkTabs,
  List,
  Tab,
  Panel,
};
