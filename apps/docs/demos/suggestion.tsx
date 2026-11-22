"use client";

import { Suggestion } from "@replicas/ui";

const suggestions = [
  "Summarise this week's changes",
  "Find slow queries",
  "Write release notes",
  "Explain the auth flow",
  "Draft a migration plan",
];

export default function SuggestionDemo() {
  return (
    <Suggestion.List style={{ width: "100%", maxWidth: 520 }}>
      {suggestions.map((suggestion) => (
        <Suggestion.Item key={suggestion}>{suggestion}</Suggestion.Item>
      ))}
    </Suggestion.List>
  );
}
