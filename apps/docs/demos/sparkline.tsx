"use client";

import { Sparkline } from "@replicas/ui";

const stats = [
  { label: "Visitors", value: "12,480", change: "+8.2%", direction: "up", points: [32, 36, 34, 41, 39, 45, 43, 48, 52, 50, 57, 61] },
  { label: "Bounce rate", value: "41.3%", change: "-2.4%", direction: "down", points: [48, 47, 49, 46, 45, 46, 44, 43, 44, 42, 42, 41] },
  { label: "Visit duration", value: "2m 14s", change: "0.0%", direction: "flat", points: [12, 14, 13, 13, 15, 13, 14, 12, 14, 13, 14, 13] },
] as const;

export default function SparklineDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, width: "100%", maxWidth: 640 }}>
      {stats.map((stat) => (
        <Sparkline.Root key={stat.label} direction={stat.direction}>
          <Sparkline.Header>
            <Sparkline.Label>{stat.label}</Sparkline.Label>
            <Sparkline.Change>{stat.change}</Sparkline.Change>
          </Sparkline.Header>
          <Sparkline.Value>{stat.value}</Sparkline.Value>
          <Sparkline.Chart points={[...stat.points]} />
        </Sparkline.Root>
      ))}
    </div>
  );
}
