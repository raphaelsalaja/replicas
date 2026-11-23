import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps, ReactNode } from "react";
import { usePortalContainer } from "./portal";
import { join } from "./utils";

function Text({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-inline-citation-text", className)} {...props} />;
}

type TriggerProps = Omit<BasePreviewCard.Trigger.Props, "className"> & { className?: string; icon?: ReactNode };

function Trigger({ className, delay = 100, icon, children, ...props }: TriggerProps) {
  return (
    <BasePreviewCard.Trigger className={join("ui-inline-citation-trigger", className)} delay={delay} {...props}>
      {icon ? (
        <span className="ui-inline-citation-trigger-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      {children}
    </BasePreviewCard.Trigger>
  );
}

type PopupProps = Omit<BasePreviewCard.Popup.Props, "className"> & {
  className?: string;
  side?: BasePreviewCard.Positioner.Props["side"];
  align?: BasePreviewCard.Positioner.Props["align"];
  sideOffset?: number;
};

function Popup({ className, side = "top", align = "center", sideOffset = 6, ...props }: PopupProps) {
  return (
    <BasePreviewCard.Portal container={usePortalContainer()}>
      <BasePreviewCard.Positioner className="ui-inline-citation-positioner" side={side} align={align} sideOffset={sideOffset}>
        <BasePreviewCard.Popup className={join("ui-inline-citation-popup", className)} {...props} />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}

type SourceProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  url: string;
  icon?: ReactNode;
  description?: ReactNode;
};

function Source({ className, title, url, icon, description, children, ...props }: SourceProps) {
  return (
    <div className={join("ui-inline-citation-source", className)} {...props}>
      <a className="ui-inline-citation-link" href={url} target="_blank" rel="noreferrer">
        {icon ? <span className="ui-inline-citation-icon" aria-hidden>{icon}</span> : null}
        <span className="ui-inline-citation-host">{new URL(url).hostname.replace(/^www\./, "")}</span>
        <span className="ui-inline-citation-hint">(opens in a new tab)</span>
      </a>
      <p className="ui-inline-citation-title">{title}</p>
      {description ? <p className="ui-inline-citation-description">{description}</p> : null}
      {children}
    </div>
  );
}

function Quote({ className, ...props }: ComponentProps<"blockquote">) {
  return <blockquote className={join("ui-inline-citation-quote", className)} {...props} />;
}

export const InlineCitation = {
  Root: BasePreviewCard.Root,
  Text,
  Trigger,
  Popup,
  Source,
  Quote,
};
