import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"article">) {
  return <article className={join("ui-place", className)} {...props} />;
}

type MediaProps = ComponentProps<"span"> & { src: string; alt?: string };

function Media({ className, src, alt = "", children, ...props }: MediaProps) {
  return (
    <span className={join("ui-place-media", className)} {...props}>
      <img src={src} alt={alt} />
      {children}
    </span>
  );
}

function Pin({ className, ...props }: ComponentProps<"span">) {
  return (
    <span className={join("ui-place-pin", className)} aria-hidden {...props}>
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 1.5a4.75 4.75 0 0 0-4.75 4.75c0 3.4 4.75 8.25 4.75 8.25s4.75-4.85 4.75-8.25A4.75 4.75 0 0 0 8 1.5zm0 6.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5z" />
      </svg>
    </span>
  );
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-place-${name}`, className)} {...props} />;
  };

const text = (name: string) =>
  function Text({ className, ...props }: ComponentProps<"span">) {
    return <span className={join(`ui-place-${name}`, className)} {...props} />;
  };

type RatingProps = Omit<ComponentProps<"span">, "children"> & { value: number; count?: number };

function Rating({ className, value, count, ...props }: RatingProps) {
  return (
    <span className={join("ui-place-rating", className)} aria-label={`Rated ${value} out of 5`} {...props}>
      <span className="ui-place-rating-value" aria-hidden>
        {value.toFixed(1)}
      </span>
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
        <path d="M8 1.75l1.9 3.95 4.35.6-3.17 3.02.78 4.3L8 11.55 4.14 13.62l.78-4.3L1.75 6.3l4.35-.6z" />
      </svg>
      {count === undefined ? null : (
        <span className="ui-place-rating-count" aria-hidden>
          ({count.toLocaleString("en-US")})
        </span>
      )}
    </span>
  );
}

type HoursProps = ComponentProps<"span"> & { open?: boolean };

function Hours({ className, open = true, ...props }: HoursProps) {
  return <span className={join("ui-place-hours", className)} data-open={open || undefined} {...props} />;
}

export const Place = {
  Root,
  Media,
  Pin,
  Content: part("content"),
  Title: text("title"),
  Rating,
  Meta: text("meta"),
  Address: text("address"),
  Hours,
  Actions: part("actions"),
};
