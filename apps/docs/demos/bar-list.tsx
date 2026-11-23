"use client";

import { BarList } from "@replicas/ui";

const sources = [
  { name: "google.com", visitors: 4820 },
  { name: "x.com", visitors: 2310 },
  { name: "github.com", visitors: 1740 },
  { name: "news.ycombinator.com", visitors: 1260 },
  { name: "linkedin.com", visitors: 640 },
  { name: "Direct", visitors: 410 },
];

const max = Math.max(...sources.map(({ visitors }) => visitors));

export default function BarListDemo() {
  return (
    <BarList.Root style={{ width: "100%", maxWidth: 420 }}>
      <BarList.Header>
        <span>Source</span>
        <span>Visitors</span>
      </BarList.Header>
      <BarList.Items>
        {sources.map(({ name, visitors }) => (
          <BarList.Item key={name} label={name} value={visitors} max={max} icon={name.charAt(0).toUpperCase()} />
        ))}
      </BarList.Items>
    </BarList.Root>
  );
}
