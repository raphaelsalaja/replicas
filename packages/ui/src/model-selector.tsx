import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ReactNode } from "react";
import { usePortalContainer } from "./portal";
import { join } from "./utils";

type TriggerProps = Omit<BaseMenu.Trigger.Props, "className"> & {
  className?: string;
  icon?: ReactNode;
  detail?: ReactNode;
};

function Trigger({ className, icon, detail, children, ...props }: TriggerProps) {
  return (
    <BaseMenu.Trigger className={join("ui-model-selector-trigger", className)} {...props}>
      {icon ? <span className="ui-model-selector-trigger-icon" aria-hidden>{icon}</span> : null}
      {children}
      {detail ? <span className="ui-model-selector-detail">{detail}</span> : null}
      <svg className="ui-model-selector-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M4.5 6.5L8 10l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </BaseMenu.Trigger>
  );
}

type PopupProps = Omit<BaseMenu.Popup.Props, "className"> & {
  className?: string;
  side?: BaseMenu.Positioner.Props["side"];
  align?: BaseMenu.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: PopupProps) {
  return (
    <BaseMenu.Portal container={usePortalContainer()}>
      <BaseMenu.Positioner className="ui-model-selector-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BaseMenu.Popup className={join("ui-model-selector-popup", className)} {...props} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

function Group({ className, ...props }: Omit<BaseMenu.Group.Props, "className"> & { className?: string }) {
  return <BaseMenu.Group className={join("ui-model-selector-group", className)} {...props} />;
}

function Label({ className, ...props }: Omit<BaseMenu.GroupLabel.Props, "className"> & { className?: string }) {
  return <BaseMenu.GroupLabel className={join("ui-model-selector-label", className)} {...props} />;
}

type ItemProps = Omit<BaseMenu.RadioItem.Props, "className"> & {
  className?: string;
  icon?: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
};

function Item({ className, icon, description, badge, closeOnClick = true, children, ...props }: ItemProps) {
  return (
    <BaseMenu.RadioItem className={join("ui-model-selector-item", className)} closeOnClick={closeOnClick} {...props}>
      {icon ? <span className="ui-model-selector-icon" aria-hidden>{icon}</span> : null}
      <span className="ui-model-selector-body">
        <span className="ui-model-selector-name">{children}</span>
        {description ? <span className="ui-model-selector-description">{description}</span> : null}
      </span>
      {badge ? <span className="ui-model-selector-badge">{badge}</span> : null}
      <BaseMenu.RadioItemIndicator className="ui-model-selector-indicator">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M4 8.5l2.5 2.5L12 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </BaseMenu.RadioItemIndicator>
    </BaseMenu.RadioItem>
  );
}

function Separator({ className, ...props }: Omit<BaseMenu.Separator.Props, "className"> & { className?: string }) {
  return <BaseMenu.Separator className={join("ui-model-selector-separator", className)} {...props} />;
}

export const ModelSelector = {
  Root: BaseMenu.Root,
  Trigger,
  Popup,
  Group,
  Label,
  RadioGroup: BaseMenu.RadioGroup,
  Item,
  Separator,
};
