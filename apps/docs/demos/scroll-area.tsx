"use client";

import { ScrollArea } from "@replicas/ui";

const activity = [
  ["09:41", "Alex Rivera shared Quarterly report with you"],
  ["09:12", "Jordan Lee commented on Launch plan"],
  ["08:57", "Morgan Chen uploaded 12 photos to Brand assets"],
  ["08:30", "Sam Patel renamed Budget draft to Budget 2027"],
  ["Mon", "Taylor Kim joined the Marketing team"],
  ["Mon", "Alex Rivera moved Invoices to Finance"],
  ["Sun", "Jordan Lee restored Meeting notes from the bin"],
  ["Sat", "Morgan Chen created the folder Client work"],
  ["Fri", "Sam Patel changed the workspace name"],
  ["Thu", "Taylor Kim invited two guests to Website redesign"],
];

export default function ScrollAreaDemo() {
  return (
    <ScrollArea.Root style={{ width: 320, height: 200 }}>
      <ScrollArea.Viewport>
        <ScrollArea.Content style={{ minWidth: 0, padding: "4px 0" }}>
          {activity.map(([time, title]) => (
            <div
              key={title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                height: 36,
                padding: "0 12px",
                fontSize: "var(--font-size-small)",
              }}
            >
              <span style={{ flexShrink: 0, width: 64, color: "var(--text-tertiary)", whiteSpace: "nowrap" }}>{time}</span>
              <span
                style={{
                  overflow: "hidden",
                  color: "var(--text-primary)",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {title}
              </span>
            </div>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar />
    </ScrollArea.Root>
  );
}
