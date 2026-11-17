import type { ComponentProps, CSSProperties } from "react";
import { join } from "./utils";

export type TagProps = ComponentProps<"span"> & {
  variant?: string;
  size?: string;
  color?: string;
  onRemove?: () => void;
  removeLabel?: string;
};

export function Tag({
  className,
  variant = "default",
  size = "medium",
  color,
  onRemove,
  removeLabel = "Remove",
  style,
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={join("ui-tag", className)}
      data-variant={variant}
      data-size={size}
      data-removable={onRemove ? "" : undefined}
      style={color ? ({ "--tag-color": color, ...style } as CSSProperties) : style}
      {...props}
    >
      {color ? <span className="ui-tag-dot" aria-hidden /> : null}
      <span className="ui-tag-label">{children}</span>
      {onRemove ? (
        <button type="button" className="ui-tag-remove" aria-label={removeLabel} onClick={onRemove}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M5 5l6 6m0-6l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
    </span>
  );
}
