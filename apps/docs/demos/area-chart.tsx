"use client";

import { Card, Chart, type ChartConfig } from "@replicas/ui";
import { useId } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

const config = {
  desktop: { label: "Desktop" },
  mobile: { label: "Mobile" },
} satisfies ChartConfig;

const data = [
  { date: "Mar 1", desktop: 1840, mobile: 920 },
  { date: "Mar 2", desktop: 2120, mobile: 1040 },
  { date: "Mar 3", desktop: 1960, mobile: 1180 },
  { date: "Mar 4", desktop: 2480, mobile: 1260 },
  { date: "Mar 5", desktop: 2310, mobile: 1420 },
  { date: "Mar 6", desktop: 1720, mobile: 1610 },
  { date: "Mar 7", desktop: 1580, mobile: 1530 },
  { date: "Mar 8", desktop: 2240, mobile: 1340 },
  { date: "Mar 9", desktop: 2690, mobile: 1480 },
  { date: "Mar 10", desktop: 2860, mobile: 1520 },
  { date: "Mar 11", desktop: 2620, mobile: 1690 },
  { date: "Mar 12", desktop: 3040, mobile: 1810 },
  { date: "Mar 13", desktop: 2410, mobile: 1960 },
  { date: "Mar 14", desktop: 2280, mobile: 2040 },
];

export default function AreaChartDemo() {
  const id = `area${useId().replace(/[^\w-]/g, "")}`;
  return (
    <Card.Root style={{ width: "100%", maxWidth: 560 }}>
      <Card.Header>
        <Card.Title>Visitors</Card.Title>
        <Card.Description>Unique visitors by device, last 14 days</Card.Description>
      </Card.Header>
      <Card.Content>
        <Chart.Root config={config} type="area">
          <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <defs>
              <Chart.Gradient id={`${id}-desktop`} color={Chart.color("desktop")} />
              <Chart.Gradient id={`${id}-mobile`} color={Chart.color("mobile")} />
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} minTickGap={24} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} width={40} tickFormatter={(value: number) => `${value / 1000}k`} />
            <Chart.Tooltip indicator="line" />
            <Area dataKey="desktop" type="monotone" stackId="visitors" stroke={Chart.color("desktop")} fill={`url(#${id}-desktop)`} />
            <Area dataKey="mobile" type="monotone" stackId="visitors" stroke={Chart.color("mobile")} fill={`url(#${id}-mobile)`} />
            <Chart.Legend />
          </AreaChart>
        </Chart.Root>
      </Card.Content>
    </Card.Root>
  );
}
