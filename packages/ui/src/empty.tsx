import type { ComponentProps } from "react";
import { join } from "./utils";

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(name === "root" ? "ui-empty" : `ui-empty-${name}`, className)} {...props} />;
  };

function Title({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={join("ui-empty-title", className)} {...props} />;
}

function Description({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-empty-description", className)} {...props} />;
}

export const Empty = {
  Root: part("root"),
  Icon: part("icon"),
  Title,
  Description,
  Actions: part("actions"),
};
