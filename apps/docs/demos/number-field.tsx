"use client";

import { NumberField } from "@replicas/ui";
import { useId } from "react";

export default function NumberFieldDemo() {
  const id = useId();

  return (
    <NumberField.Root id={id} defaultValue={5} min={1} max={50}>
      <NumberField.ScrubArea>
        <label htmlFor={id}>Seats</label>
      </NumberField.ScrubArea>
      <NumberField.Group>
        <NumberField.Decrement />
        <NumberField.Input />
        <NumberField.Increment />
      </NumberField.Group>
    </NumberField.Root>
  );
}
