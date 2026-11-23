"use client";

import { Chat, Message, PromptInput, Reasoning } from "@replicas/ui";
import { type FormEvent, useState } from "react";

type Turn = { id: number; from: "user" | "assistant"; text: string };

const opening: Turn[] = [
  { id: 1, from: "user", text: "Why does the deploy take seven minutes?" },
  {
    id: 2,
    from: "assistant",
    text: "Image optimisation takes almost four of them. It reruns on every deploy because the cache key includes the commit hash, so nothing is reused between builds.",
  },
  { id: 3, from: "user", text: "Can we key it on the image contents instead?" },
  {
    id: 4,
    from: "assistant",
    text: "Yes. Hash each source file and use that as the key. Unchanged images then come straight from the cache, which should bring the step down to a few seconds.",
  },
];

export default function ChatDemo() {
  const [turns, setTurns] = useState(opening);
  const [text, setText] = useState("");

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    setTurns((current) => [
      ...current,
      { id: current.length + 1, from: "user", text },
      { id: current.length + 2, from: "assistant", text: "I'll look into that next." },
    ]);
    setText("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 520 }}>
      <Chat.Root style={{ height: 340 }}>
        <Chat.Viewport>
          {turns.map((turn) =>
            turn.from === "user" ? (
              <Message.Root key={turn.id} from="user">
                <Message.Content>{turn.text}</Message.Content>
              </Message.Root>
            ) : (
              <Message.Root key={turn.id}>
                <Message.Content>
                  {turn.id === 2 ? (
                    <Reasoning.Root>
                      <Reasoning.Trigger description="4s">Thought</Reasoning.Trigger>
                      <Reasoning.Content>The build log shows where the time goes.</Reasoning.Content>
                    </Reasoning.Root>
                  ) : null}
                  <p>{turn.text}</p>
                </Message.Content>
              </Message.Root>
            ),
          )}
        </Chat.Viewport>
        <Chat.ScrollButton />
      </Chat.Root>
      <PromptInput.Root onSubmit={send}>
        <PromptInput.Textarea
          aria-label="Message"
          placeholder="Reply…"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <PromptInput.Button iconOnly aria-label="Add files">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </PromptInput.Button>
          </PromptInput.Tools>
          <PromptInput.Submit empty={!text.trim()} disabled={!text.trim()} />
        </PromptInput.Footer>
      </PromptInput.Root>
    </div>
  );
}
