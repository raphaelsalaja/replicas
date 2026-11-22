"use client";

import { Task } from "@replicas/ui";

const search = (
  <svg viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10.25 10.25L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const file = (
  <svg viewBox="0 0 16 16" fill="none">
    <path d="M4 2.5h5l3 3v8H4zM9 2.5v3h3" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
  </svg>
);

export default function TaskDemo() {
  return (
    <Task.Root defaultOpen style={{ width: "100%", maxWidth: 420 }}>
      <Task.Trigger description="3 steps">Found the project files</Task.Trigger>
      <Task.Content>
        <Task.Item icon={search}>Searched for page components</Task.Item>
        <Task.Item icon={file}>
          Read <Task.File>app/page.tsx</Task.File>
        </Task.Item>
        <Task.Item icon={file}>
          Read <Task.File>app/layout.tsx</Task.File>
        </Task.Item>
      </Task.Content>
    </Task.Root>
  );
}
