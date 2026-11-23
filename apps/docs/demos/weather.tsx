"use client";

import { Weather } from "@replicas/ui";

const days = [
  { label: "Today", condition: "partly-cloudy", high: "21°", low: "12°" },
  { label: "Fri", condition: "clear", high: "23°", low: "13°" },
  { label: "Sat", condition: "cloudy", high: "19°", low: "12°" },
  { label: "Sun", condition: "rain", high: "16°", low: "11°" },
  { label: "Mon", condition: "storm", high: "15°", low: "10°" },
] as const;

export default function WeatherDemo() {
  return (
    <Weather.Root condition="partly-cloudy" style={{ width: "100%", maxWidth: 420 }}>
      <Weather.Header>
        <Weather.Location>San Francisco</Weather.Location>
        <Weather.Summary>Partly cloudy</Weather.Summary>
      </Weather.Header>
      <Weather.Current>
        <Weather.Icon condition="partly-cloudy" />
        <Weather.Temperature>18°</Weather.Temperature>
        <Weather.Details>
          <Weather.Detail>H 21° L 12°</Weather.Detail>
          <Weather.Detail>Wind 14 km/h</Weather.Detail>
          <Weather.Detail>Humidity 72%</Weather.Detail>
        </Weather.Details>
      </Weather.Current>
      <Weather.Forecast>
        {days.map((day) => (
          <Weather.Day key={day.label} {...day} />
        ))}
      </Weather.Forecast>
    </Weather.Root>
  );
}
