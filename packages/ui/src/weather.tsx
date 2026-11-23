import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type Condition = "clear" | "partly-cloudy" | "cloudy" | "rain" | "storm" | "snow";

const icons: Record<Condition, ReactNode> = {
  clear: (
    <>
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  "partly-cloudy": (
    <>
      <path d="M9 3.5v1.5M3.5 9H5M5.1 5.1l1 1M12.9 5.1l-1 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6.2 11a3.25 3.25 0 0 1 5.9-2.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 19.5h9a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 8 13.5a3 3 0 0 0 0 6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </>
  ),
  cloudy: <path d="M7 18.5h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 11.5a3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />,
  rain: (
    <>
      <path d="M7 15h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 8a3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8.5 18l-1 2.5M12.5 18l-1 2.5M16.5 18l-1 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  storm: (
    <>
      <path d="M7 15h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 8a3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12.5 16l-2 3h3l-2 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  snow: (
    <>
      <path d="M7 15h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 8a3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8.5 19h.01M12 20.5h.01M15.5 19h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};

type IconProps = Omit<ComponentProps<"svg">, "children"> & { condition: Condition };

function Icon({ className, condition, ...props }: IconProps) {
  return (
    <svg className={join("ui-weather-icon", className)} viewBox="0 0 24 24" fill="none" data-condition={condition} aria-hidden {...props}>
      {icons[condition]}
    </svg>
  );
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-weather-${name}`, className)} {...props} />;
  };

const text = (name: string) =>
  function Text({ className, ...props }: ComponentProps<"span">) {
    return <span className={join(`ui-weather-${name}`, className)} {...props} />;
  };

type RootProps = ComponentProps<"div"> & { condition?: Condition };

function Root({ className, condition, ...props }: RootProps) {
  return <div className={join("ui-weather", className)} data-condition={condition} {...props} />;
}

function Forecast({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={join("ui-weather-forecast", className)} {...props} />;
}

type DayProps = Omit<ComponentProps<"li">, "children"> & { label: ReactNode; condition: Condition; high: ReactNode; low: ReactNode };

function Day({ className, label, condition, high, low, ...props }: DayProps) {
  return (
    <li className={join("ui-weather-day", className)} {...props}>
      <span className="ui-weather-day-label">{label}</span>
      <Icon condition={condition} />
      <span className="ui-weather-high">{high}</span>
      <span className="ui-weather-low">{low}</span>
    </li>
  );
}

export const Weather = {
  Root,
  Header: part("header"),
  Location: text("location"),
  Summary: text("summary"),
  Current: part("current"),
  Icon,
  Temperature: text("temperature"),
  Details: part("details"),
  Detail: text("detail"),
  Forecast,
  Day,
};
