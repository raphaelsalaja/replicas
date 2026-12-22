import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactElement,
  type ReactNode,
  useContext,
} from "react";
import {
  type LegendPayload,
  Legend as RechartsLegend,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  type TooltipContentProps,
} from "recharts";
import { join } from "./utils";

export type ChartConfig = Record<string, { label: ReactNode; color?: string }>;

type ChartType = "area" | "bar" | "line" | "pie" | "radial";

const ConfigContext = createContext<ChartConfig>({});

const color = (key: string) => `var(--color-${key})`;

type RootProps = Omit<ComponentProps<"div">, "children"> & {
  config: ChartConfig;
  type?: ChartType;
  children: ReactElement;
};

function Root({ config, type, className, style, children, ...props }: RootProps) {
  const colors = Object.fromEntries(
    Object.entries(config).map(([key, entry], index) => [`--color-${key}`, entry.color ?? `var(--chart-${(index % 5) + 1})`]),
  );
  return (
    <ConfigContext value={config}>
      <div className={join("ui-chart", className)} data-chart={type} style={{ ...colors, ...style } as CSSProperties} {...props}>
        <ResponsiveContainer initialDimension={{ width: 320, height: 200 }}>{children}</ResponsiveContainer>
      </div>
    </ConfigContext>
  );
}

type Indicator = "dot" | "line" | "dashed";

type Format = (value: number, key: string) => ReactNode;

const entryKey = (config: ChartConfig, name: unknown, dataKey: unknown, payload?: unknown) => {
  if (typeof name === "string" && name in config) return name;
  if (typeof dataKey === "string" && dataKey in config) return dataKey;
  const own = payload && typeof payload === "object" ? Object.values(payload).find((value) => typeof value === "string" && value in config) : undefined;
  return String(own ?? dataKey ?? name ?? "");
};

type TooltipContentOptions = { indicator?: Indicator; hideLabel?: boolean; format?: Format; formatLabel?: (label: ReactNode) => ReactNode };

function TooltipContent({
  active,
  payload,
  label,
  indicator = "dot",
  hideLabel = false,
  format,
  formatLabel,
}: Partial<TooltipContentProps> & TooltipContentOptions) {
  const config = useContext(ConfigContext);
  if (!active || !payload?.length) return null;
  const items = payload.filter((item) => item.type !== "none");
  const heading = hideLabel || label === undefined ? null : (formatLabel?.(label) ?? config[String(label)]?.label ?? label);
  return (
    <div className="ui-chart-tooltip" data-indicator={indicator}>
      {heading === null ? null : <div className="ui-chart-tooltip-label">{heading}</div>}
      <div className="ui-chart-tooltip-items">
        {items.map((item) => {
          const key = entryKey(config, item.name, item.dataKey, item.payload);
          const value = typeof item.value === "number" ? (format?.(item.value, key) ?? item.value.toLocaleString()) : item.value;
          return (
            <div key={key} className="ui-chart-tooltip-item" style={{ "--chart-indicator": item.payload?.fill ?? item.color } as CSSProperties}>
              <span className="ui-chart-tooltip-indicator" aria-hidden />
              <span className="ui-chart-tooltip-name">{config[key]?.label ?? item.name}</span>
              <span className="ui-chart-tooltip-value">{value as ReactNode}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

type TooltipProps = Omit<ComponentProps<typeof RechartsTooltip>, "content"> & TooltipContentOptions;

function Tooltip({ indicator, hideLabel, format, formatLabel, ...props }: TooltipProps) {
  return (
    <RechartsTooltip
      isAnimationActive={false}
      {...props}
      content={(content) => <TooltipContent {...content} indicator={indicator} hideLabel={hideLabel} format={format} formatLabel={formatLabel} />}
    />
  );
}

function LegendContent({ payload }: { payload?: ReadonlyArray<LegendPayload> }) {
  const config = useContext(ConfigContext);
  if (!payload?.length) return null;
  return (
    <ul className="ui-chart-legend">
      {payload
        .filter((item) => item.type !== "none")
        .map((item) => {
          const key = entryKey(config, item.value, item.dataKey, item.payload);
          return (
            <li key={key} className="ui-chart-legend-item" style={{ "--chart-indicator": item.color } as CSSProperties}>
              <span className="ui-chart-legend-indicator" aria-hidden />
              {config[key]?.label ?? item.value}
            </li>
          );
        })}
    </ul>
  );
}

type LegendProps = Omit<ComponentProps<typeof RechartsLegend>, "content">;

function Legend(props: LegendProps) {
  return <RechartsLegend verticalAlign="bottom" itemSorter={null} {...props} content={({ payload }) => <LegendContent payload={payload} />} />;
}

type GradientProps = Omit<ComponentProps<"linearGradient">, "children"> & { id: string; color: string };

function Gradient({ color: stop, className, ...props }: GradientProps) {
  return (
    <linearGradient className={join("ui-chart-gradient", className)} x1="0" y1="0" x2="0" y2="1" {...props}>
      <stop className="ui-chart-gradient-start" offset="0%" stopColor={stop} />
      <stop className="ui-chart-gradient-end" offset="100%" stopColor={stop} />
    </linearGradient>
  );
}

type BarShapeProps = { x?: number; y?: number; width?: number; height?: number; fill?: string; dataKey?: unknown; stacked?: boolean };

function BarShape({ x = 0, y = 0, width = 0, height = 0, fill, dataKey, stacked }: BarShapeProps) {
  if (!width || !height) return null;
  return (
    <rect
      className="ui-chart-bar"
      data-key={typeof dataKey === "string" ? dataKey : undefined}
      data-stacked={stacked || undefined}
      x={x}
      y={height < 0 ? y + height : y}
      width={width}
      height={Math.abs(height)}
      fill={fill}
    />
  );
}

type CenterProps = { viewBox?: { cx?: number; cy?: number }; value: ReactNode; label?: ReactNode };

function Center({ viewBox, value, label }: CenterProps) {
  const cx = viewBox?.cx ?? 0;
  const cy = viewBox?.cy ?? 0;
  return (
    <text className="ui-chart-center" x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
      <tspan className="ui-chart-center-value" x={cx} dy={label ? "-0.4em" : 0}>
        {value}
      </tspan>
      {label ? (
        <tspan className="ui-chart-center-label" x={cx} dy="1.6em">
          {label}
        </tspan>
      ) : null}
    </text>
  );
}

export const Chart = {
  Root,
  Tooltip,
  TooltipContent,
  Legend,
  LegendContent,
  Gradient,
  BarShape,
  Center,
  color,
};
