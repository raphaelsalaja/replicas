"use client";

import { Attachment, PromptInput } from "@replicas/ui";
import { useState } from "react";

export default function PromptInputDemo() {
  const [text, setText] = useState("");
  const [files, setFiles] = useState(["schema.sql", "error.log"]);

  return (
    <PromptInput.Root
      style={{ width: "100%", maxWidth: 520 }}
      onSubmit={(event) => {
        event.preventDefault();
        setText("");
      }}
    >
      {files.length ? (
        <PromptInput.Attachments>
          {files.map((name) => (
            <Attachment.Root key={name}>
              <Attachment.Preview />
              <Attachment.Name>{name}</Attachment.Name>
              <Attachment.Remove label={`Remove ${name}`} onClick={() => setFiles(files.filter((file) => file !== name))} />
            </Attachment.Root>
          ))}
        </PromptInput.Attachments>
      ) : null}
      <PromptInput.Textarea
        aria-label="Message"
        placeholder="Ask anything, @ to mention files"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <PromptInput.Footer>
        <PromptInput.Tools>
          <PromptInput.Button iconOnly aria-label="Attach files">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </PromptInput.Button>
          <PromptInput.Button>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden>
              <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.25" />
              <path d="M1.75 8h12.5M8 1.75c1.75 1.8 2.5 3.9 2.5 6.25S9.75 12.45 8 14.25C6.25 12.45 5.5 10.35 5.5 8S6.25 3.55 8 1.75z" stroke="currentColor" strokeWidth="1.25" />
            </svg>
            Search
          </PromptInput.Button>
        </PromptInput.Tools>
        <PromptInput.Submit disabled={!text.trim()} />
      </PromptInput.Footer>
    </PromptInput.Root>
  );
}
