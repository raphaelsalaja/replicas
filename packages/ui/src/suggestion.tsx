import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function List({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-suggestion-list", className)} {...props} />;
}

type ItemProps = Omit<ComponentProps<typeof SdkButton>, "className"> & { className?: string; icon?: ReactNode };

function Item({ className, icon, children, ...props }: ItemProps) {
  return (
    <SdkButton className={join("ui-suggestion", className)} {...props}>
      {icon ? (
        <span className="ui-suggestion-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      <span className="ui-suggestion-label">{children as ReactNode}</span>
    </SdkButton>
  );
}

export const Suggestion = {
  List,
  Item,
};
