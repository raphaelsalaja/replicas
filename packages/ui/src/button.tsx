import { Button as SdkButton } from "@ui-sdk/react/button";
import { Children, type ComponentProps, Fragment, isValidElement, type ReactNode } from "react";
import { join } from "./utils";

export type ButtonProps = Omit<ComponentProps<typeof SdkButton>, "className"> & {
  className?: string;
  variant?: string;
  size?: string;
  iconOnly?: boolean;
  loading?: boolean;
  nativeButton?: boolean;
};

// Each run of words gets a span, so a style can space them apart from an icon on either side. It lays out as if it
// weren't there until the style overrides it.
function labelled(children: ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  let words: ReactNode[] = [];
  const flush = () => {
    if (words.length)
      out.push(
        <span key={`label-${out.length}`} className="ui-button-label" style={{ display: "contents" }}>
          {words}
        </span>,
      );
    words = [];
  };
  for (const child of Children.toArray(children)) {
    if (typeof child === "string" || typeof child === "number") {
      words.push(child);
      continue;
    }
    flush();
    if (isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment) out.push(<Fragment key={child.key}>{labelled(child.props.children)}</Fragment>);
    else out.push(child);
  }
  flush();
  return out;
}

export function Button({
  className,
  variant = "secondary",
  size = "medium",
  iconOnly = false,
  loading = false,
  disabled,
  nativeButton: _nativeButton,
  children,
  ...props
}: ButtonProps) {
  return (
    <SdkButton
      className={join("ui-button", className)}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      {...props}
    >
      {loading ? <span className="ui-button-spinner" aria-hidden /> : null}
      {labelled(children as ReactNode)}
    </SdkButton>
  );
}
