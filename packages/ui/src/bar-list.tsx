import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-bar-list", className)} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-bar-list-header", className)} aria-hidden {...props} />;
}

function Items({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={join("ui-bar-list-items", className)} {...props} />;
}

type ItemProps = Omit<ComponentProps<"li">, "children"> & {
  value: number;
  max: number;
  label: ReactNode;
  icon?: ReactNode;
  display?: ReactNode;
};

function Item({ className, value, max, label, icon, display, style, ...props }: ItemProps) {
  const share = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
  return (
    <li className={join("ui-bar-list-item", className)} style={{ "--bar-list-share": share, ...style } as CSSProperties} {...props}>
      <span className="ui-bar-list-bar" aria-hidden />
      <span className="ui-bar-list-label">
        {icon ? <span className="ui-bar-list-icon">{icon}</span> : null}
        <span className="ui-bar-list-name">{label}</span>
      </span>
      <span className="ui-bar-list-value">{display ?? value.toLocaleString()}</span>
    </li>
  );
}

export const BarList = { Root, Header, Items, Item };
