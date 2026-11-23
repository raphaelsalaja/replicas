"use client";

import { Stock, Toggle, ToggleGroup } from "@replicas/ui";
import { useState } from "react";

const series: Record<string, number[]> = {
  "1D": [180.05, 180.4, 179.8, 180.9, 181.3, 180.7, 181.6, 182.1, 181.8, 182.6, 182.2, 182.4],
  "5D": [176.2, 177.8, 177.1, 178.9, 178.4, 179.6, 180.05, 181.2, 182.4],
  "1M": [171.4, 169.8, 172.6, 174.1, 173.2, 175.9, 177.3, 176.1, 178.8, 180.05, 182.4],
  "1Y": [142.3, 149.8, 147.1, 155.6, 161.2, 158.4, 166.9, 171.3, 168.7, 176.5, 182.4],
};

export default function StockDemo() {
  const [range, setRange] = useState("1D");
  return (
    <Stock.Root direction="up" style={{ width: "100%", maxWidth: 420 }}>
      <Stock.Header>
        <Stock.Symbol>ACME</Stock.Symbol>
        <Stock.Name>Acme Corp · NASDAQ</Stock.Name>
      </Stock.Header>
      <Stock.Quote>
        <Stock.Price>$182.40</Stock.Price>
        <Stock.Change>+2.35 (1.31%)</Stock.Change>
      </Stock.Quote>
      <Stock.Chart points={series[range]} baseline={range === "1D" ? 180.05 : undefined} />
      <Stock.Ranges>
        <ToggleGroup size="small" value={[range]} onValueChange={(value) => value[0] && setRange(value[0] as string)}>
          {Object.keys(series).map((key) => (
            <Toggle key={key} value={key} size="small">
              {key}
            </Toggle>
          ))}
        </ToggleGroup>
      </Stock.Ranges>
      <Stock.Stats>
        <Stock.Stat label="Open" value="180.12" />
        <Stock.Stat label="High" value="183.05" />
        <Stock.Stat label="Low" value="179.64" />
        <Stock.Stat label="Mkt cap" value="2.84T" />
      </Stock.Stats>
    </Stock.Root>
  );
}
