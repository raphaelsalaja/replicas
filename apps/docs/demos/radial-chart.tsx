"use client";

import { Card, Chart, type ChartConfig } from "@replicas/ui";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";

const config = {
  requests: { label: "Requests" },
  bandwidth: { label: "Bandwidth" },
  builds: { label: "Build minutes" },
} satisfies ChartConfig;

const data = [
  { resource: "builds", used: 38, fill: Chart.color("builds") },
  { resource: "bandwidth", used: 64, fill: Chart.color("bandwidth") },
  { resource: "requests", used: 82, fill: Chart.color("requests") },
];

export default function RadialChartDemo() {
  return (
    <Card.Root style={{ width: "100%", maxWidth: 360 }}>
      <Card.Header>
        <Card.Title>Usage</Card.Title>
        <Card.Description>Share of the plan used this cycle</Card.Description>
      </Card.Header>
      <Card.Content>
        <Chart.Root config={config} type="radial">
          <RadialBarChart data={data} innerRadius="36%" outerRadius="96%" startAngle={90} endAngle={-270} barSize={12}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <Chart.Tooltip hideLabel format={(value) => `${value}%`} />
            <RadialBar dataKey="used" nameKey="resource" background cornerRadius={6} />
            <Chart.Legend />
          </RadialBarChart>
        </Chart.Root>
      </Card.Content>
    </Card.Root>
  );
}
