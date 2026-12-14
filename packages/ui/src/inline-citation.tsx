"use client";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/react/hover-card";
import type { ComponentProps, ReactNode } from "react";
import { usePopupContainer } from "./popup";
import { join } from "./utils";

function Text({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-inline-citation-text", className)} {...props} />;
}

type TriggerProps = Omit<ComponentProps<typeof HoverCardTrigger>, "className"> & { className?: string; icon?: ReactNode };

function Trigger({ className, icon, children, ...props }: TriggerProps) {
  return (
    <HoverCardTrigger className={join("ui-inline-citation-trigger", className)} {...props}>
      {icon ? (
        <span className="ui-inline-citation-trigger-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      {children as ReactNode}
    </HoverCardTrigger>
  );
}

type PopupProps = Omit<ComponentProps<typeof HoverCardContent>, "className"> & { className?: string };

function Popup({ className, side = "top", align = "center", sideOffset = 6, ...props }: PopupProps) {
  return <HoverCardContent className={join("ui-inline-citation-popup", className)} side={side} align={align} sideOffset={sideOffset} {...props} />;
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

function Root(props: ComponentProps<typeof HoverCard>) {
  return <HoverCard container={usePopupContainer()} delay={100} {...props} />;
}

export const InlineCitation = {
  Root,
  Text,
  Trigger,
  Popup,
  Source,
  Quote,
};
