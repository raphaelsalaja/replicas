"use client";

import { Button, Chat, Message, PromptInput, Reasoning } from "@replicas/ui";
import { type FormEvent, useEffect, useState } from "react";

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
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => {
      setTurns((current) => [...current, { id: current.length + 1, from: "assistant", text: "I'll look into that next." }]);
      setTyping(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [typing]);

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim() || typing) return;
    setTurns((current) => [...current, { id: current.length + 1, from: "user", text }]);
    setText("");
    setTyping(true);
  };

  return (
    <Chat.Root style={{ width: "100%", maxWidth: 520, height: 480 }}>
      <Chat.Header>
        <Chat.Title>Assistant</Chat.Title>
        <Button variant="ghost" size="small" iconOnly aria-label="New chat">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </Button>
        <Button variant="ghost" size="small" iconOnly aria-label="Close">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </Button>
      </Chat.Header>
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
        {typing ? <Chat.Typing /> : null}
      </Chat.Viewport>
      <Chat.ScrollButton />
      <Chat.Footer>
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
            <PromptInput.Actions>
              <PromptInput.Button iconOnly aria-label="Dictate">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden>
                  <rect x="6" y="2" width="4" height="7.5" rx="2" stroke="currentColor" strokeWidth="1.25" />
                  <path d="M3.75 7.5a4.25 4.25 0 0 0 8.5 0M8 11.75V14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
                </svg>
              </PromptInput.Button>
            </PromptInput.Actions>
            <PromptInput.Submit empty={!text.trim()} disabled={!text.trim()} />
          </PromptInput.Footer>
        </PromptInput.Root>
        <Chat.Disclaimer>Answers can be wrong. Check anything important.</Chat.Disclaimer>
      </Chat.Footer>
    </Chat.Root>
  );
}
