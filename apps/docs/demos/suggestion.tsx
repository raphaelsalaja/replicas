"use client";

import { Suggestion } from "@replicas/ui";

const icon = (path: string) => (
  <svg viewBox="0 0 16 16" fill="none">
    <path d={path} stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const suggestions = [
  { label: "Summarise this week's changes", icon: icon("M3 4h10M3 8h10M3 12h6") },
  { label: "Find slow queries", icon: icon("M7 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM10.5 10.5L14 14") },
  { label: "Write release notes", icon: icon("M10.5 2.5l3 3L6 13H3v-3z") },
  { label: "Explain the auth flow", icon: icon("M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z") },
  { label: "Draft a migration plan", icon: icon("M3 3.5h4v4H3zM9 8.5h4v4H9zM7 5.5h3.5V8.5") },
];

export default function SuggestionDemo() {
  return (
    <Suggestion.List style={{ width: "100%", maxWidth: 520 }}>
      {suggestions.map((suggestion) => (
        <Suggestion.Item key={suggestion.label} icon={suggestion.icon}>
          {suggestion.label}
        </Suggestion.Item>
      ))}
    </Suggestion.List>
  );
}
