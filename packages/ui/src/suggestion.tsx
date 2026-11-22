import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";
import { join } from "./utils";

function List({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-suggestion-list", className)} {...props} />;
}

function Item({ className, ...props }: Omit<BaseButton.Props, "className"> & { className?: string }) {
  return <BaseButton className={join("ui-suggestion", className)} {...props} />;
}

export const Suggestion = {
  List,
  Item,
};
