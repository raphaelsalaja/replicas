"use client";

import { NumberField } from "@replicas/ui";
import { useId } from "react";

export default function NumberFieldDemo() {
  const id = useId();

  return (
    <NumberField.Root id={id} defaultValue={2} min={1} max={8}>
      <NumberField.ScrubArea>
        <label htmlFor={id}>Cycle duration (weeks)</label>
      </NumberField.ScrubArea>
      <NumberField.Group>
        <NumberField.Decrement />
        <NumberField.Input />
        <NumberField.Increment />
      </NumberField.Group>
    </NumberField.Root>
  );
}
