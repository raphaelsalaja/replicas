import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type Direction = "up" | "down" | "flat";

type RootProps = ComponentProps<"div"> & { direction?: Direction };

function Root({ className, direction = "up", ...props }: RootProps) {
  return <div className={join("ui-stock", className)} data-direction={direction} {...props} />;
}

const part = (name: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div className={join(`ui-stock-${name}`, className)} {...props} />;
  };

const text = (name: string) =>
  function Text({ className, ...props }: ComponentProps<"span">) {
    return <span className={join(`ui-stock-${name}`, className)} {...props} />;
  };

type ChartProps = Omit<ComponentProps<"svg">, "children" | "points"> & { points: number[]; baseline?: number };

function Chart({ className, points, baseline, ...props }: ChartProps) {
  const width = 300;
  const height = 96;
  const min = Math.min(...points, baseline ?? Number.POSITIVE_INFINITY);
  const max = Math.max(...points, baseline ?? Number.NEGATIVE_INFINITY);
  const range = max - min || 1;
  const x = (index: number) => (index / Math.max(points.length - 1, 1)) * width;
  const y = (value: number) => height - 4 - ((value - min) / range) * (height - 8);
  const line = points.map((value, index) => `${index ? "L" : "M"}${x(index).toFixed(1)} ${y(value).toFixed(1)}`).join(" ");
  return (
    <svg className={join("ui-stock-chart", className)} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden {...props}>
      <path className="ui-stock-area" d={`${line} L${width} ${height} L0 ${height} Z`} />
      {baseline === undefined ? null : <line className="ui-stock-baseline" x1="0" x2={width} y1={y(baseline)} y2={y(baseline)} />}
      <path className="ui-stock-line" d={line} fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Stats({ className, ...props }: ComponentProps<"dl">) {
  return <dl className={join("ui-stock-stats", className)} {...props} />;
}

type StatProps = Omit<ComponentProps<"div">, "children"> & { label: ReactNode; value: ReactNode };

function Stat({ className, label, value, ...props }: StatProps) {
  return (
    <div className={join("ui-stock-stat", className)} {...props}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export const Stock = {
  Root,
  Header: part("header"),
  Symbol: text("symbol"),
  Name: text("name"),
  Quote: part("quote"),
  Price: text("price"),
  Change: text("change"),
  Chart,
  Ranges: part("ranges"),
  Stats,
  Stat,
};
