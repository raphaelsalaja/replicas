import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, children, ...props }: ComponentProps<"nav">) {
  return (
    <nav aria-label="Breadcrumb" className={join("ui-breadcrumbs", className)} {...props}>
      <ol className="ui-breadcrumbs-list">{children}</ol>
    </nav>
  );
}

function Item({ className, ...props }: ComponentProps<"li">) {
  return <li className={join("ui-breadcrumbs-item", className)} {...props} />;
}

function Link({ className, ...props }: ComponentProps<"a">) {
  return <a className={join("ui-breadcrumbs-link", className)} {...props} />;
}

function Page({ className, ...props }: ComponentProps<"span">) {
  return <span aria-current="page" className={join("ui-breadcrumbs-page", className)} {...props} />;
}

function Separator({ className, children, ...props }: ComponentProps<"li">) {
  return (
    <li role="presentation" aria-hidden className={join("ui-breadcrumbs-separator", className)} {...props}>
      {children ?? (
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M6.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </li>
  );
}

export const Breadcrumbs = { Root, Item, Link, Page, Separator };
