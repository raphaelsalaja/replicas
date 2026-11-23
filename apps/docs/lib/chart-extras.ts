import type { Extra, Part, Prop } from "./extras";

const className: Prop = { name: "className", type: "string", description: "CSS class applied to the element." };
const children: Prop = { name: "children", type: "ReactNode", description: "Content of the element." };
const plain = (name: string, element: string) => ({ name, description: `Renders a ${element} element.`, props: [className] });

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

const gradient: Part = {
  name: "Gradient",
  description: "Renders a vertical <linearGradient> in the series colour. The style sets each stop's opacity.",
  props: [
    { name: "id", type: "string", description: "Referenced as fill=\"url(#id)\"." },
    { name: "color", type: "string", description: "The series colour." },
  ],
};

const center: Part = {
  name: "Center",
  description: "Renders a <text> with a figure and a label in the middle of the chart. Pass it as a Recharts Label's content.",
  props: [
    { name: "value", type: "ReactNode", description: "The figure." },
    { name: "label", type: "ReactNode", description: "What the figure counts." },
  ],
};

export const chartExtras: Record<string, Extra> = {
  "area-chart": {
    title: "Area Chart",
    subtitle: "A trend over time, filled down to the axis, with series stacked or overlaid.",
    anatomy: `<Chart.Root config={config} type="area">
  <AreaChart data={data}>
    <defs>
      <Chart.Gradient id="fill-desktop" color={Chart.color("desktop")} />
    </defs>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="date" />
    <Chart.Tooltip />
    <Area dataKey="desktop" stroke={Chart.color("desktop")} fill="url(#fill-desktop)" />
    <Chart.Legend />
  </AreaChart>
</Chart.Root>`,
    parts: chartParts("area", [gradient]),
  },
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
  "pie-chart": {
    title: "Pie Chart",
    subtitle: "Shares of a whole, as a donut with the total in the middle.",
    anatomy: `<Chart.Root config={config} type="pie">
  <PieChart>
    <Chart.Tooltip hideLabel />
    <Pie data={data} dataKey="visitors" nameKey="browser" innerRadius="62%">
      <Label content={<Chart.Center value="9,000" label="Visitors" />} />
    </Pie>
    <Chart.Legend />
  </PieChart>
</Chart.Root>`,
    parts: chartParts("pie", [center]),
  },
  "radial-chart": {
    title: "Radial Chart",
    subtitle: "Progress toward a limit, as rings on a track.",
    anatomy: `<Chart.Root config={config} type="radial">
  <RadialBarChart data={data}>
    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
    <Chart.Tooltip hideLabel />
    <RadialBar dataKey="used" nameKey="resource" background />
    <Chart.Legend />
  </RadialBarChart>
</Chart.Root>`,
    parts: chartParts("radial", [center]),
  },
  sparkline: {
    title: "Sparkline",
    subtitle: "A figure with its change and a small trend line.",
    anatomy: `<Sparkline.Root direction="up">
  <Sparkline.Header>
    <Sparkline.Label />
    <Sparkline.Change />
  </Sparkline.Header>
  <Sparkline.Value />
  <Sparkline.Chart points={[…]} />
</Sparkline.Root>`,
    parts: [
      { name: "Root", description: "Renders a <div> element.", props: [{ name: "direction", type: "'up' | 'down' | 'flat'", default: "'up'", description: "Which way the figure moved. Exposed as data-direction." }, className] },
      plain("Header", "<div>"),
      plain("Label", "<span>"),
      plain("Value", "<span>"),
      plain("Change", "<span>"),
      { name: "Chart", description: "Renders an <svg> with an area and a line.", props: [{ name: "points", type: "number[]", description: "Values, oldest first." }, className] },
    ],
  },
  "bar-list": {
    title: "Bar List",
    subtitle: "Ranked rows, each filled in proportion to its value.",
    anatomy: `<BarList.Root>
  <BarList.Header />
  <BarList.Items>
    <BarList.Item label="google.com" value={4820} max={4820} />
  </BarList.Items>
</BarList.Root>`,
    parts: [
      plain("Root", "<div>"),
      { name: "Header", description: "Renders a <div> for the column headings.", props: [children, className] },
      plain("Items", "<ul>"),
      {
        name: "Item",
        description: "Renders an <li> with a bar, the label and the value. The bar's share is set as --bar-list-share, from 0 to 1.",
        props: [
          { name: "label", type: "ReactNode", description: "What the row counts." },
          { name: "value", type: "number", description: "The row's value." },
          { name: "max", type: "number", description: "The value of a full bar, usually the top row's." },
          { name: "icon", type: "ReactNode", description: "A favicon, flag or initial before the label." },
          { name: "display", type: "ReactNode", description: "Replaces the formatted value." },
          className,
        ],
      },
    ],
  },
};
