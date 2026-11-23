import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"article">) {
  return <article className={join("ui-calendar-event", className)} {...props} />;
}

type DateProps = Omit<ComponentProps<"span">, "children"> & { month: ReactNode; day: ReactNode; weekday?: ReactNode };

function DateTile({ className, month, day, weekday, ...props }: DateProps) {
  return (
    <span className={join("ui-calendar-event-date", className)} {...props}>
      <span className="ui-calendar-event-month">{month}</span>
      <span className="ui-calendar-event-day">{day}</span>
      {weekday ? <span className="ui-calendar-event-weekday">{weekday}</span> : null}
    </span>
  );
}

function Content({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-calendar-event-content", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-calendar-event-title", className)} {...props} />;
}

const row = (name: string, icon: ReactNode) =>
  function Row({ className, children, ...props }: ComponentProps<"span">) {
    return (
      <span className={join(`ui-calendar-event-${name}`, className)} {...props}>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          {icon}
        </svg>
        {children}
      </span>
    );
  };

const clock = (
  <>
    <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.25" />
    <path d="M8 5v3.25l2 1.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const pin = (
  <>
    <path d="M8 14s4.5-4.25 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 9.75 8 14 8 14z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    <circle cx="8" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.25" />
  </>
);

const people = (
  <>
    <circle cx="6" cy="5.5" r="2.25" stroke="currentColor" strokeWidth="1.25" />
    <path d="M2 13c.5-2.25 2-3.25 4-3.25s3.5 1 4 3.25M10.5 3.5a2.25 2.25 0 0 1 0 4.25M11.5 9.9c1.25.4 2.15 1.4 2.5 3.1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
  </>
);

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-calendar-event-actions", className)} {...props} />;
}

export const CalendarEvent = {
  Root,
  Date: DateTile,
  Content,
  Title,
  Time: row("time", clock),
  Location: row("location", pin),
  Attendees: row("attendees", people),
  Actions,
};
