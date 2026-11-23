import type { ComponentProps } from "react";
import { join } from "./utils";

type Direction = "up" | "down" | "flat";

type RootProps = ComponentProps<"div"> & { direction?: Direction };

function Root({ className, direction = "up", ...props }: RootProps) {
  return <div className={join("ui-sparkline", className)} data-direction={direction} {...props} />;
}

const text = (name: string) =>
  function Text({ className, ...props }: ComponentProps<"span">) {
    return <span className={join(`ui-sparkline-${name}`, className)} {...props} />;
  };

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-sparkline-header", className)} {...props} />;
}

type ChartProps = Omit<ComponentProps<"svg">, "children" | "points"> & { points: number[] };

function Chart({ className, points, ...props }: ChartProps) {
  const width = 120;
  const height = 32;
  const min = Math.min(...points);
  const range = Math.max(...points) - min || 1;
  const x = (index: number) => (index / Math.max(points.length - 1, 1)) * width;
  const y = (value: number) => height - 2 - ((value - min) / range) * (height - 4);
  const line = points.map((value, index) => `${index ? "L" : "M"}${x(index).toFixed(1)} ${y(value).toFixed(1)}`).join(" ");
  return (
    <svg className={join("ui-sparkline-chart", className)} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden {...props}>
      <path className="ui-sparkline-area" d={`${line} L${width} ${height} L0 ${height} Z`} />
      <path className="ui-sparkline-line" d={line} fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export const Sparkline = {
  Root,
  Header,
  Label: text("label"),
  Value: text("value"),
  Change: text("change"),
  Chart,
};
