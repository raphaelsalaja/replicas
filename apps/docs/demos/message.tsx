"use client";

import { Message } from "@replicas/ui";
import { useState } from "react";

const icon = (path: string) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d={path} stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function MessageDemo() {
  const [rating, setRating] = useState<"up" | "down">();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", maxWidth: 480 }}>
      <Message.Root from="user">
        <Message.Content>How do I add a settings dialog?</Message.Content>
      </Message.Root>
      <Message.Root>
        <Message.Content>
          <p>Add a Dialog to the page, then open it from the gear button in the header. Keep the form inside the popup so focus stays in the dialog while it's open.</p>
        </Message.Content>
        <Message.Actions>
          <Message.Action label="Copy">{icon("M5.5 5.5h7v7h-7zM10.5 3.5h-7v7")}</Message.Action>
          <Message.Action label="Good response" pressed={rating === "up"} onClick={() => setRating(rating === "up" ? undefined : "up")}>
            {icon("M5 7v6.5M5 7l2.5-4.5c.9 0 1.5.7 1.5 1.5V6h3a1 1 0 0 1 1 1.1l-.6 5.5a1 1 0 0 1-1 .9H5M5 7H3v6.5h2")}
          </Message.Action>
          <Message.Action label="Bad response" pressed={rating === "down"} onClick={() => setRating(rating === "down" ? undefined : "down")}>
            {icon("M11 9V2.5M11 9l-2.5 4.5c-.9 0-1.5-.7-1.5-1.5V10H4a1 1 0 0 1-1-1.1l.6-5.5a1 1 0 0 1 1-.9H11M11 9h2V2.5h-2")}
          </Message.Action>
          <Message.Action label="Retry">{icon("M3 8a5 5 0 1 0 1.5-3.5M3 3v2.5h2.5")}</Message.Action>
          <Message.Timestamp dateTime="2026-03-14T09:41">Just now</Message.Timestamp>
        </Message.Actions>
      </Message.Root>
    </div>
  );
}
