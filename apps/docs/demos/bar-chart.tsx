"use client";

import { Card, Chart, type ChartConfig } from "@replicas/ui";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

const config = {
  signups: { label: "Sign-ups" },
  upgrades: { label: "Upgrades" },
} satisfies ChartConfig;

const data = [
  { month: "Jan", signups: 186, upgrades: 80 },
  { month: "Feb", signups: 305, upgrades: 124 },
  { month: "Mar", signups: 237, upgrades: 118 },
  { month: "Apr", signups: 273, upgrades: 96 },
  { month: "May", signups: 209, upgrades: 130 },
  { month: "Jun", signups: 314, upgrades: 152 },
];

export default function BarChartDemo() {
  return (
    <Card.Root style={{ width: "100%", maxWidth: 560 }}>
      <Card.Header>
        <Card.Title>Growth</Card.Title>
        <Card.Description>Sign-ups and upgrades, January to June</Card.Description>
      </Card.Header>
      <Card.Content>
        <Chart.Root config={config} type="bar">
          <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }} barGap={4}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
            <Chart.Tooltip />
            <Bar dataKey="signups" fill={Chart.color("signups")} shape={Chart.BarShape} maxBarSize={24} />
            <Bar dataKey="upgrades" fill={Chart.color("upgrades")} shape={Chart.BarShape} maxBarSize={24} />
            <Chart.Legend />
          </BarChart>
        </Chart.Root>
      </Card.Content>
    </Card.Root>
  );
}
