import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type RootProps = ComponentProps<"article"> & { status?: "scheduled" | "on-time" | "delayed" | "cancelled" | "landed" };

function Root({ className, status, ...props }: RootProps) {
  return <article className={join("ui-flight", className)} data-status={status} {...props} />;
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-flight-${name}`, className)} {...props} />;
  };

const text = (name: string) =>
  function Text({ className, ...props }: ComponentProps<"span">) {
    return <span className={join(`ui-flight-${name}`, className)} {...props} />;
  };

type EndpointProps = Omit<ComponentProps<"div">, "children"> & { time: ReactNode; code: ReactNode; city?: ReactNode };

function Endpoint({ className, time, code, city, ...props }: EndpointProps) {
  return (
    <div className={join("ui-flight-endpoint", className)} {...props}>
      <span className="ui-flight-time">{time}</span>
      <span className="ui-flight-code">{code}</span>
      {city ? <span className="ui-flight-city">{city}</span> : null}
    </div>
  );
}

type PathProps = Omit<ComponentProps<"div">, "children"> & { duration: ReactNode; stops?: ReactNode };

function Path({ className, duration, stops, ...props }: PathProps) {
  return (
    <div className={join("ui-flight-path", className)} {...props}>
      <span className="ui-flight-duration">{duration}</span>
      <span className="ui-flight-line" aria-hidden>
        <svg viewBox="0 0 16 16" fill="currentColor">
          <path d="M14.5 8c0-.55-.45-1-1-1H10L6.75 2.5H5.5L7 7H4L3 5.5H2l.5 2.5L2 10.5h1L4 9h3l-1.5 4.5h1.25L10 9h3.5c.55 0 1-.45 1-1z" />
        </svg>
      </span>
      {stops ? <span className="ui-flight-stops">{stops}</span> : null}
    </div>
  );
}

export const Flight = {
  Root,
  Header: part("header"),
  Airline: text("airline"),
  Number: text("number"),
  Status: text("status"),
  Route: part("route"),
  Endpoint,
  Path,
  Footer: part("footer"),
  Detail: text("detail"),
  Price: text("price"),
};
