"use client";

import { Toggle, ToggleGroup } from "@replicas/ui";

export default function ToggleGroupDemo() {
  return (
    <>
      <ToggleGroup defaultValue={["list"]} aria-label="Layout">
        <Toggle size="small" value="list">
          List
        </Toggle>
        <Toggle size="small" value="grid">
          Grid
        </Toggle>
        <Toggle size="small" value="calendar">
          Calendar
        </Toggle>
      </ToggleGroup>
      <ToggleGroup multiple defaultValue={["bold"]} aria-label="Formatting">
        <Toggle size="small" value="bold">
          Bold
        </Toggle>
        <Toggle size="small" value="italic">
          Italic
        </Toggle>
        <Toggle size="small" value="underline">
          Underline
        </Toggle>
        <Toggle size="small" value="strikethrough">
          Strikethrough
        </Toggle>
      </ToggleGroup>
    </>
  );
}
