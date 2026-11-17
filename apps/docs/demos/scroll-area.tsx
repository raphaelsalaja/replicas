"use client";

import { ScrollArea } from "@replicas/ui";

const issues = [
  ["ENG-412", "Sync cycle progress to project updates"],
  ["ENG-409", "Keyboard shortcut for moving issues between views"],
  ["ENG-405", "Label picker loses focus after creating a label"],
  ["ENG-398", "Triage inbox shows archived issues"],
  ["ENG-391", "Roadmap timeline flickers on zoom"],
  ["ENG-387", "Add priority to issue templates"],
  ["ENG-380", "Slack notifications for project milestones"],
  ["ENG-374", "Sub-issue count is wrong in board view"],
  ["ENG-369", "Allow custom statuses per team"],
  ["ENG-361", "GitHub branch names ignore team prefix"],
];

export default function ScrollAreaDemo() {
  return (
    <ScrollArea.Root style={{ width: 320, height: 200 }}>
      <ScrollArea.Viewport>
        <ScrollArea.Content style={{ minWidth: 0, padding: "4px 0" }}>
          {issues.map(([id, title]) => (
            <div
              key={id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                height: 36,
                padding: "0 12px",
                fontSize: "var(--font-size-small)",
              }}
            >
              <span style={{ flexShrink: 0, width: 64, color: "var(--text-tertiary)", whiteSpace: "nowrap" }}>{id}</span>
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
