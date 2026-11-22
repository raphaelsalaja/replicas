"use client";

import { ModelSelector } from "@replicas/ui";
import { useState } from "react";

const models: Record<string, { value: string; name: string; description: string; badge?: string }[]> = {
  Frontier: [
    { value: "large", name: "Large", description: "Best for hard, multi-step work" },
    { value: "medium", name: "Medium", description: "Balanced speed and quality", badge: "New" },
  ],
  Fast: [{ value: "small", name: "Small", description: "Quick edits and questions" }],
};

const names = Object.fromEntries(Object.values(models).flat().map((model) => [model.value, model.name]));

export default function ModelSelectorDemo() {
  const [model, setModel] = useState("medium");
  const [effort, setEffort] = useState("High");

  return (
    <div style={{ display: "flex", gap: 4 }}>
      <ModelSelector.Root>
        <ModelSelector.Trigger aria-label={`Model: ${names[model]}`}>{names[model]}</ModelSelector.Trigger>
        <ModelSelector.Popup>
          <ModelSelector.RadioGroup value={model} onValueChange={setModel}>
            {Object.entries(models).map(([group, items], index) => (
              <ModelSelector.Group key={group}>
                {index > 0 ? <ModelSelector.Separator /> : null}
                <ModelSelector.Label>{group}</ModelSelector.Label>
                {items.map((item) => (
                  <ModelSelector.Item key={item.value} value={item.value} description={item.description} badge={item.badge}>
                    {item.name}
                  </ModelSelector.Item>
                ))}
              </ModelSelector.Group>
            ))}
          </ModelSelector.RadioGroup>
        </ModelSelector.Popup>
      </ModelSelector.Root>
      <ModelSelector.Root>
        <ModelSelector.Trigger aria-label={`Effort: ${effort}`}>{effort}</ModelSelector.Trigger>
        <ModelSelector.Popup>
          <ModelSelector.RadioGroup value={effort} onValueChange={setEffort}>
            <ModelSelector.Group>
              <ModelSelector.Label>Effort</ModelSelector.Label>
              {["Low", "Medium", "High"].map((level) => (
                <ModelSelector.Item key={level} value={level}>
                  {level}
                </ModelSelector.Item>
              ))}
            </ModelSelector.Group>
          </ModelSelector.RadioGroup>
        </ModelSelector.Popup>
      </ModelSelector.Root>
    </div>
  );
}
