import type { ReactNode } from "react";

// A popup's demo is only the button that opens it, so it is shown where an app would have one.
const scenes: Record<string, [title: string, description: string]> = {
  "alert-dialog": ["Website redesign", "12 files, edited 2 hours ago"],
  autocomplete: ["Assignee", "Search the team"],
  combobox: ["Quarterly report", "Last edited by Sam Patel"],
  dialog: ["Jordan Lee", "Member since March"],
  drawer: ["Quarterly report", "Shared with 4 people"],
  menu: ["Taylor Kim", "Personal workspace"],
  popover: ["Mobile app launch", "Due 3 December"],
  "preview-card": ["Quarterly report", "Approved yesterday"],
  select: ["Taylor Kim", "Can open this file"],
  switch: ["Drafts", "Kept for 30 days"],
  toast: ["Profile", "You have unsaved changes"],
  tooltip: ["Documents", "8 files"],
};

export function Scene({ slug, children }: { slug: string; children: ReactNode }) {
  const scene = scenes[slug];
  if (!scene) return children;
  const [title, description] = scene;

  return (
    <div className="scene">
      <div>
        <p>{title}</p>
        <p>{description}</p>
      </div>
      <div className="scene-action">{children}</div>
    </div>
  );
}
