"use client";

import { Slider } from "@replicas/ui";

export default function SliderDemo() {
  return (
    <Slider.Root defaultValue={3} min={0} max={8}>
      <Slider.Label>Estimate</Slider.Label>
      <Slider.Value>{(_, values) => `${values[0]} points`}</Slider.Value>
      <Slider.Control />
    </Slider.Root>
  );
}
