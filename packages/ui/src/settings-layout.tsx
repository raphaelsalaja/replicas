import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-layout", className)} {...props} />;
}

function Nav({ className, "aria-label": label = "Settings", ...props }: ComponentProps<"nav">) {
  return <nav className={join("ui-settings-layout-nav", className)} aria-label={label} {...props} />;
}

function NavGroup({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-layout-nav-group", className)} {...props} />;
}

function NavLabel({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-layout-nav-label", className)} {...props} />;
}

type NavItemProps = ComponentProps<"a"> & { active?: boolean; icon?: ReactNode };

function NavItem({ className, active, icon, children, ...props }: NavItemProps) {
  return (
    <a
      className={join("ui-settings-layout-nav-item", className)}
      data-active={active ? "" : undefined}
      aria-current={active ? "page" : undefined}
      {...props}
    >
      {icon ? <span className="ui-settings-layout-nav-icon">{icon}</span> : null}
      {children}
    </a>
  );
}

function Content({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-settings-layout-content", className)} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"header">) {
  return <header className={join("ui-settings-layout-header", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"h1">) {
  return <h1 className={join("ui-settings-layout-title", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-settings-layout-description", className)} {...props} />;
}

export const SettingsLayout = { Root, Nav, NavGroup, NavLabel, NavItem, Content, Header, Title, Description };
