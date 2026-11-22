"use client";

import { Attachment, ModelSelector, PromptInput } from "@replicas/ui";
import { useState } from "react";

const photo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Cdefs%3E%3ClinearGradient id='s' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23f6c9a8'/%3E%3Cstop offset='1' stop-color='%23f2e4d3'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='96' height='96' fill='url(%23s)'/%3E%3Ccircle cx='66' cy='30' r='10' fill='%23fff3e6'/%3E%3Cpath d='M0 70l26-22 18 14 16-12 36 28v18H0z' fill='%238aa58c'/%3E%3Cpath d='M0 80l30-16 24 12 18-8 24 12v16H0z' fill='%235f7f63'/%3E%3C/svg%3E";

const models = ["Large", "Medium", "Small"];

export default function PromptInputDemo() {
  const [text, setText] = useState("");
  const [model, setModel] = useState("Medium");
  const [files, setFiles] = useState(["hillside.png", "schema.sql"]);
  const remove = (name: string) => setFiles(files.filter((file) => file !== name));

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
          {files.includes("hillside.png") ? (
            <Attachment.Root type="image" kind="image">
              <Attachment.Preview src={photo} alt="Hillside at sunset" />
              <Attachment.Remove label="Remove hillside.png" onClick={() => remove("hillside.png")} />
            </Attachment.Root>
          ) : null}
          {files.includes("schema.sql") ? (
            <Attachment.Root kind="code">
              <Attachment.Preview extension="SQL" />
              <Attachment.Name>schema.sql</Attachment.Name>
              <Attachment.Remove label="Remove schema.sql" onClick={() => remove("schema.sql")} />
            </Attachment.Root>
          ) : null}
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
          <ModelSelector.Root>
            <ModelSelector.Trigger aria-label={`Model: ${model}`}>{model}</ModelSelector.Trigger>
            <ModelSelector.Popup>
              <ModelSelector.RadioGroup value={model} onValueChange={setModel}>
                {models.map((name) => (
                  <ModelSelector.Item key={name} value={name}>
                    {name}
                  </ModelSelector.Item>
                ))}
              </ModelSelector.RadioGroup>
            </ModelSelector.Popup>
          </ModelSelector.Root>
        </PromptInput.Tools>
        <PromptInput.Submit disabled={!text.trim()} />
      </PromptInput.Footer>
    </PromptInput.Root>
  );
}
