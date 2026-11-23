import type { ComponentProps } from "react";
import { join } from "./utils";

function List({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-connector-list", className)} {...props} />;
}

type RootProps = ComponentProps<"div"> & { connected?: boolean };

function Root({ className, connected = false, ...props }: RootProps) {
  return <div className={join("ui-connector", className)} data-connected={connected || undefined} {...props} />;
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"span">) {
    return <span className={join(`ui-connector-${name}`, className)} {...props} />;
  };

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-connector-actions", className)} {...props} />;
}

export const Connector = {
  List,
  Root,
  Icon: part("icon"),
  Content: part("content"),
  Title: part("title"),
  Description: part("description"),
  Status: part("status"),
  Actions,
};
