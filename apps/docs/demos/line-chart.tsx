"use client";

import { Card, Chart, type ChartConfig } from "@replicas/ui";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

const config = {
  web: { label: "Web" },
  api: { label: "API" },
  jobs: { label: "Jobs" },
} satisfies ChartConfig;

const data = [
  { time: "00:00", web: 182, api: 240, jobs: 64 },
  { time: "03:00", web: 120, api: 198, jobs: 92 },
  { time: "06:00", web: 164, api: 226, jobs: 140 },
  { time: "09:00", web: 286, api: 312, jobs: 118 },
  { time: "12:00", web: 342, api: 298, jobs: 102 },
  { time: "15:00", web: 318, api: 356, jobs: 126 },
  { time: "18:00", web: 264, api: 330, jobs: 88 },
  { time: "21:00", web: 228, api: 272, jobs: 72 },
];

export default function LineChartDemo() {
  return (
    <Card.Root style={{ width: "100%", maxWidth: 560 }}>
      <Card.Header>
        <Card.Title>Response time</Card.Title>
        <Card.Description>p95 in milliseconds, last 24 hours</Card.Description>
      </Card.Header>
      <Card.Content>
        <Chart.Root config={config} type="line">
          <LineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
            <Chart.Tooltip format={(value) => `${value} ms`} />
            <Line dataKey="web" type="monotone" stroke={Chart.color("web")} dot={false} />
            <Line dataKey="api" type="monotone" stroke={Chart.color("api")} dot={false} />
            <Line dataKey="jobs" type="monotone" stroke={Chart.color("jobs")} dot={false} strokeDasharray="4 4" />
            <Chart.Legend />
          </LineChart>
        </Chart.Root>
      </Card.Content>
    </Card.Root>
  );
}
