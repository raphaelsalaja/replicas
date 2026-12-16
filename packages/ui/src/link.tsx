import type { ComponentProps } from "react";
import { join } from "./utils";

export type LinkProps = ComponentProps<"a"> & {
  variant?: string;
  external?: boolean;
};

export function Link({ className, variant = "default", external = false, children, ...props }: LinkProps) {
  return (
    <a
      className={join("ui-link", className)}
      data-variant={variant}
      {...(external ? { target: "_blank", rel: "noreferrer" } : null)}
      {...props}
    >
      {/* Lays out as if it weren't there. A style that underlines the words alone overrides this. */}
      <span className="ui-link-label" style={{ display: "contents" }}>
        {children}
      </span>
      {external ? (
        <svg className="ui-link-external" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M6 4h6v6M12 4l-7.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </a>
  );
}
