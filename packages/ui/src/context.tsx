import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps, ReactNode } from "react";
import { usePortalContainer } from "./portal";
import { join } from "./utils";

const percent = (value: number, max: number) => Math.min(100, Math.max(0, max > 0 ? (value / max) * 100 : 0));

type TriggerProps = Omit<BasePreviewCard.Trigger.Props, "className"> & {
  className?: string;
  value: number;
  max: number;
};

function Trigger({ className, value, max, delay = 100, children, ...props }: TriggerProps) {
  const used = percent(value, max);
  return (
    <BasePreviewCard.Trigger
      className={join("ui-context-trigger", className)}
      render={<button type="button" />}
      delay={delay}
      aria-label={`${Math.round(used)}% of context used`}
      {...props}
    >
      <svg className="ui-context-ring" viewBox="0 0 16 16" fill="none" aria-hidden>
        <circle className="ui-context-ring-track" cx="8" cy="8" r="6" strokeWidth="2" />
        <circle
          className="ui-context-ring-value"
          cx="8"
          cy="8"
          r="6"
          strokeWidth="2"
          pathLength={100}
          strokeDasharray={`${used} 100`}
          transform="rotate(-90 8 8)"
        />
      </svg>
      {children ?? <span className="ui-context-percent">{Math.round(used)}%</span>}
    </BasePreviewCard.Trigger>
  );
}

type PopupProps = Omit<BasePreviewCard.Popup.Props, "className"> & {
  className?: string;
  side?: BasePreviewCard.Positioner.Props["side"];
  align?: BasePreviewCard.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "top", align = "end", sideOffset = 8, ...props }: PopupProps) {
  return (
    <BasePreviewCard.Portal container={usePortalContainer()}>
      <BasePreviewCard.Positioner className="ui-context-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BasePreviewCard.Popup className={join("ui-context-popup", className)} {...props} />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}

type HeaderProps = Omit<ComponentProps<"div">, "title"> & { title?: ReactNode; value: ReactNode };

function Header({ className, title = "Context", value, ...props }: HeaderProps) {
  return (
    <div className={join("ui-context-header", className)} {...props}>
      <span className="ui-context-title">{title}</span>
      <span className="ui-context-value">{value}</span>
    </div>
  );
}

function Bar({ className, value, max, ...props }: ComponentProps<"div"> & { value: number; max: number }) {
  return (
    <div className={join("ui-context-bar", className)} aria-hidden {...props}>
      <span className="ui-context-bar-fill" style={{ width: `${percent(value, max)}%` }} />
    </div>
  );
}

function Rows({ className, ...props }: ComponentProps<"dl">) {
  return <dl className={join("ui-context-rows", className)} {...props} />;
}

type RowProps = Omit<ComponentProps<"div">, "children"> & { label: ReactNode; value: ReactNode };

function Row({ className, label, value, ...props }: RowProps) {
  return (
    <div className={join("ui-context-row", className)} {...props}>
      <dt className="ui-context-row-label">{label}</dt>
      <dd className="ui-context-row-value">{value}</dd>
    </div>
  );
}

function Footer({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-context-footer", className)} {...props} />;
}

export const Context = {
  Root: BasePreviewCard.Root,
  Trigger,
  Popup,
  Header,
  Bar,
  Rows,
  Row,
  Footer,
};
