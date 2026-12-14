"use client";

import {
  Menu as SdkMenu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuItemIndicator,
  MenuSeparator,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import type { ComponentProps, ReactNode } from "react";
import { usePopupContainer } from "./popup";
import { join } from "./utils";

function Root(props: ComponentProps<typeof SdkMenu>) {
  return <SdkMenu container={usePopupContainer()} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof MenuTrigger>, "className"> & {
  className?: string;
  icon?: ReactNode;
  detail?: ReactNode;
};

function Trigger({ className, icon, detail, children, ...props }: TriggerProps) {
  return (
    <MenuTrigger className={join("ui-model-selector-trigger", className)} {...props}>
      {icon ? <span className="ui-model-selector-trigger-icon" aria-hidden>{icon}</span> : null}
      {children as ReactNode}
      {detail ? <span className="ui-model-selector-detail">{detail}</span> : null}
      <svg className="ui-model-selector-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M4.5 6.5L8 10l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </MenuTrigger>
  );
}

type PopupProps = Omit<ComponentProps<typeof MenuContent>, "className"> & { className?: string };

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <MenuContent
      className={join("ui-model-selector-popup", className)}
      side={side}
      align={align}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function Group({ className, ...props }: Omit<ComponentProps<typeof MenuGroup>, "className"> & { className?: string }) {
  return <MenuGroup className={join("ui-model-selector-group", className)} {...props} />;
}

function Label({ className, ...props }: Omit<ComponentProps<typeof MenuGroupLabel>, "className"> & { className?: string }) {
  return <MenuGroupLabel className={join("ui-model-selector-label", className)} {...props} />;
}

type ItemProps = Omit<ComponentProps<typeof MenuRadioItem>, "className" | "closeOnSelect"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
  closeOnClick?: boolean;
};

function Item({ className, icon, description, badge, closeOnClick = true, children, ...props }: ItemProps) {
  return (
    <MenuRadioItem className={join("ui-model-selector-item", className)} closeOnSelect={closeOnClick} {...props}>
      {icon ? <span className="ui-model-selector-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-model-selector-body">
        <span className="ui-model-selector-name">{children as ReactNode}</span>
        {description ? <span className="ui-model-selector-description">{description}</span> : null}
      </span>
      {badge ? <span className="ui-model-selector-badge">{badge}</span> : null}
      <MenuItemIndicator className="ui-model-selector-indicator">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M4 8.5l2.5 2.5L12 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </MenuItemIndicator>
    </MenuRadioItem>
  );
}

function Separator({ className, ...props }: Omit<ComponentProps<typeof MenuSeparator>, "className"> & { className?: string }) {
  return <MenuSeparator className={join("ui-model-selector-separator", className)} {...props} />;
}

export const ModelSelector = {
  Root,
  Trigger,
  Popup,
  Group,
  Label,
  RadioGroup: MenuRadioGroup,
  Item,
  Separator,
};
