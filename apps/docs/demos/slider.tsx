"use client";

import { Slider } from "@replicas/ui";

export default function SliderDemo() {
  return (
    <Slider.Root defaultValue={60} min={0} max={100}>
      <Slider.Label>Volume</Slider.Label>
      <Slider.Value>{({ value }) => `${value}%`}</Slider.Value>
      <Slider.Control />
    </Slider.Root>
  );
}
