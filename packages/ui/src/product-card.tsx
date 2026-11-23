import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function List({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-product-card-list", className)} {...props} />;
}

function Root({ className, ...props }: ComponentProps<"a">) {
  return <a className={join("ui-product-card", className)} {...props} />;
}

type MediaProps = ComponentProps<"span"> & { src: string; alt?: string };

function Media({ className, src, alt = "", children, ...props }: MediaProps) {
  return (
    <span className={join("ui-product-card-media", className)} {...props}>
      <img src={src} alt={alt} />
      {children}
    </span>
  );
}

function Badge({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-product-card-badge", className)} {...props} />;
}

function Body({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-product-card-body", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-product-card-title", className)} {...props} />;
}

type RatingProps = Omit<ComponentProps<"span">, "children"> & { value: number; count?: number };

function Rating({ className, value, count, ...props }: RatingProps) {
  return (
    <span className={join("ui-product-card-rating", className)} aria-label={`Rated ${value} out of 5${count === undefined ? "" : ` from ${count} reviews`}`} {...props}>
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
        <path d="M8 1.75l1.9 3.95 4.35.6-3.17 3.02.78 4.3L8 11.55 4.14 13.62l.78-4.3L1.75 6.3l4.35-.6z" />
      </svg>
      <span className="ui-product-card-rating-value" aria-hidden>
        {value.toFixed(1)}
      </span>
      {count === undefined ? null : (
        <span className="ui-product-card-rating-count" aria-hidden>
          ({count})
        </span>
      )}
    </span>
  );
}

function Price({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-product-card-price", className)} {...props} />;
}

function OriginalPrice({ className, ...props }: ComponentProps<"s">) {
  return <s className={join("ui-product-card-original-price", className)} {...props} />;
}

type SellerProps = ComponentProps<"span"> & { icon?: ReactNode };

function Seller({ className, icon, children, ...props }: SellerProps) {
  return (
    <span className={join("ui-product-card-seller", className)} {...props}>
      {icon ? (
        <span className="ui-product-card-seller-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}

export const ProductCard = {
  List,
  Root,
  Media,
  Badge,
  Body,
  Title,
  Rating,
  Price,
  OriginalPrice,
  Seller,
};
