"use client";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/react/hover-card";
import type { ComponentProps, ReactNode } from "react";
import { usePopupContainer } from "./popup";
import { join } from "./utils";

const percent = (value: number, max: number) => Math.min(100, Math.max(0, max > 0 ? (value / max) * 100 : 0));

type TriggerProps = Omit<ComponentProps<typeof HoverCardTrigger>, "className" | "value"> & {
  className?: string;
  value: number;
  max: number;
};

function Trigger({ className, value, max, children, ...props }: TriggerProps) {
  const used = percent(value, max);
  return (
    <HoverCardTrigger
      className={join("ui-context-trigger", className)}
      render={<button type="button" />}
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
      {(children as ReactNode) ?? <span className="ui-context-percent">{Math.round(used)}%</span>}
    </HoverCardTrigger>
  );
}

type PopupProps = Omit<ComponentProps<typeof HoverCardContent>, "className"> & { className?: string };

function Popup({ className, side = "top", align = "end", sideOffset = 8, ...props }: PopupProps) {
  return <HoverCardContent className={join("ui-context-popup", className)} side={side} align={align} sideOffset={sideOffset} {...props} />;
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

function Root(props: ComponentProps<typeof HoverCard>) {
  return <HoverCard container={usePopupContainer()} delay={100} {...props} />;
}

export const Context = {
  Root,
  Trigger,
  Popup,
  Header,
  Bar,
  Rows,
  Row,
  Footer,
};
