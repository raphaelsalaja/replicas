"use client";

import { Card, Chart, type ChartConfig } from "@replicas/ui";
import { Label, Pie, PieChart } from "recharts";

const config = {
  chrome: { label: "Chrome" },
  safari: { label: "Safari" },
  firefox: { label: "Firefox" },
  edge: { label: "Edge" },
  other: { label: "Other" },
} satisfies ChartConfig;

const data = [
  { browser: "chrome", visitors: 4280, fill: Chart.color("chrome") },
  { browser: "safari", visitors: 2610, fill: Chart.color("safari") },
  { browser: "firefox", visitors: 980, fill: Chart.color("firefox") },
  { browser: "edge", visitors: 720, fill: Chart.color("edge") },
  { browser: "other", visitors: 410, fill: Chart.color("other") },
];

const total = data.reduce((sum, { visitors }) => sum + visitors, 0);

export default function PieChartDemo() {
  return (
    <Card.Root style={{ width: "100%", maxWidth: 360 }}>
      <Card.Header>
        <Card.Title>Browsers</Card.Title>
        <Card.Description>Visitors by browser, this month</Card.Description>
      </Card.Header>
      <Card.Content>
        <Chart.Root config={config} type="pie">
          <PieChart>
            <Chart.Tooltip hideLabel />
            <Pie data={data} dataKey="visitors" nameKey="browser" innerRadius="62%" outerRadius="88%" paddingAngle={2}>
              <Label content={<Chart.Center value={total.toLocaleString()} label="Visitors" />} position="center" />
            </Pie>
            <Chart.Legend />
          </PieChart>
        </Chart.Root>
      </Card.Content>
    </Card.Root>
  );
}
