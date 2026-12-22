import type { Extra, Part, Prop } from "./extras";

const className: Prop = { name: "className", type: "string", description: "CSS class applied to the element." };

const chartParts = (type: string, extra: Part[] = []): Part[] => [
  {
    name: "Root",
    description: "Renders a <div> that sizes the chart and sets a --color-<key> variable for each series, from the style's --chart-1 to --chart-5.",
    props: [
      { name: "config", type: "ChartConfig", description: "Each series' key, label and optional colour." },
      { name: "type", type: `'${type}'`, description: "The kind of chart. Exposed as data-chart." },
      { name: "children", type: "ReactElement", description: "One Recharts chart." },
      className,
    ],
  },
  {
    name: "Tooltip",
    description: "A Recharts tooltip that renders the style's card, with a swatch, label and value for each series.",
    props: [
      { name: "indicator", type: "'dot' | 'line' | 'dashed'", default: "'dot'", description: "Swatch shape. Exposed as data-indicator." },
      { name: "hideLabel", type: "boolean", default: "false", description: "Hides the heading, such as the date." },
      { name: "format", type: "(value: number, key: string) => ReactNode", description: "Formats each value." },
      { name: "formatLabel", type: "(label: ReactNode) => ReactNode", description: "Formats the heading." },
    ],
  },
  { name: "Legend", description: "A Recharts legend that renders a <ul> of series with their swatches.", props: [] },
  ...extra,
  { name: "color", description: "Returns the colour variable for a series key, to pass as a fill or stroke.", props: [{ name: "key", type: "string", description: "A key from the config." }] },
];

export const chartExtras: Record<string, Extra> = {
  "bar-chart": {
    title: "Bar Chart",
    subtitle: "Values compared across categories, with series side by side or stacked.",
    anatomy: `<Chart.Root config={config} type="bar">
  <BarChart data={data}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" />
    <Chart.Tooltip />
    <Bar dataKey="signups" fill={Chart.color("signups")} shape={Chart.BarShape} />
    <Chart.Legend />
  </BarChart>
</Chart.Root>`,
    parts: chartParts("bar", [
      { name: "BarShape", description: "Renders each bar as a <rect>, so the style can round its corners with rx.", props: [] },
    ]),
  },
  "line-chart": {
    title: "Line Chart",
    subtitle: "Several series over time, drawn as lines.",
    anatomy: `<Chart.Root config={config} type="line">
  <LineChart data={data}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="time" />
    <Chart.Tooltip />
    <Line dataKey="api" stroke={Chart.color("api")} dot={false} />
    <Chart.Legend />
  </LineChart>
</Chart.Root>`,
    parts: chartParts("line"),
  },
};
