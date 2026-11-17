import type { ComponentProps } from "react";
import { join } from "./utils";

function Root({ className, variant, ...props }: ComponentProps<"div"> & { variant?: string }) {
  return <div className={join("ui-card", className)} data-variant={variant} {...props} />;
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-card-${name}`, className)} {...props} />;
  };

function Title({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={join("ui-card-title", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-card-description", className)} {...props} />;
}

export const Card = {
  Root,
  Header: part("header"),
  Title,
  Description,
  Content: part("content"),
  Footer: part("footer"),
};
