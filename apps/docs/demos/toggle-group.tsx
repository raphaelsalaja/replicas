"use client";

import { Toggle, ToggleGroup } from "@replicas/ui";

export default function ToggleGroupDemo() {
  return (
    <>
      <ToggleGroup defaultValue={["list"]} aria-label="Layout">
        <Toggle size="small" value="list">
          List
        </Toggle>
        <Toggle size="small" value="board">
          Board
        </Toggle>
        <Toggle size="small" value="timeline">
          Timeline
        </Toggle>
      </ToggleGroup>
      <ToggleGroup multiple defaultValue={["urgent", "high"]} aria-label="Priority">
        <Toggle size="small" value="urgent">
          Urgent
        </Toggle>
        <Toggle size="small" value="high">
          High
        </Toggle>
        <Toggle size="small" value="medium">
          Medium
        </Toggle>
        <Toggle size="small" value="low">
          Low
        </Toggle>
      </ToggleGroup>
    </>
  );
}
