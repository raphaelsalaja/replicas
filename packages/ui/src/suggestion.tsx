import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function List({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-suggestion-list", className)} {...props} />;
}

type ItemProps = Omit<BaseButton.Props, "className"> & { className?: string; icon?: ReactNode };

function Item({ className, icon, children, ...props }: ItemProps) {
  return (
    <BaseButton className={join("ui-suggestion", className)} {...props}>
      {icon ? (
        <span className="ui-suggestion-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      {children}
    </BaseButton>
  );
}

export const Suggestion = {
  List,
  Item,
};
