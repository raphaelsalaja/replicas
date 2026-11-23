"use client";

import { Attachment, Context, ModelSelector, PromptInput } from "@replicas/ui";
import { useState } from "react";

const photo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Cdefs%3E%3ClinearGradient id='s' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23f6c9a8'/%3E%3Cstop offset='1' stop-color='%23f2e4d3'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='96' height='96' fill='url(%23s)'/%3E%3Ccircle cx='66' cy='30' r='10' fill='%23fff3e6'/%3E%3Cpath d='M0 70l26-22 18 14 16-12 36 28v18H0z' fill='%238aa58c'/%3E%3Cpath d='M0 80l30-16 24 12 18-8 24 12v16H0z' fill='%235f7f63'/%3E%3C/svg%3E";

const models = ["Large", "Medium", "Small"];
const modes = [
  { name: "Ask every time", description: "Check with you before each command and edit." },
  { name: "Approve for me", description: "Run safe actions and ask before anything risky." },
];

const spark = (
  <svg viewBox="0 0 16 16" fill="none">
    <path d="M8 2l1.4 3.6L13 7l-3.6 1.4L8 12l-1.4-3.6L3 7l3.6-1.4z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
  </svg>
);

export default function PromptInputDemo() {
  const [text, setText] = useState("");
  const [model, setModel] = useState("Large");
  const [mode, setMode] = useState("Approve for me");
  const [files, setFiles] = useState(["hillside.png", "schema.sql"]);
  const [connect, setConnect] = useState(true);
  const remove = (name: string) => setFiles(files.filter((file) => file !== name));

  return (
    <PromptInput.Frame style={{ width: "100%", maxWidth: 560 }}>
      <PromptInput.Bar side="top">
        <PromptInput.Button>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden>
            <rect x="2.5" y="3.5" width="11" height="7.5" rx="1" stroke="currentColor" strokeWidth="1.25" />
            <path d="M1.5 13h13" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
          This computer
        </PromptInput.Button>
        <PromptInput.Button>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M2 4.5c0-.55.45-1 1-1h3l1.5 1.5H13c.55 0 1 .45 1 1V12c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
          </svg>
          replicas
        </PromptInput.Button>
      </PromptInput.Bar>
      <PromptInput.Root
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
        <PromptInput.Textarea aria-label="Message" placeholder="Ask anything" value={text} onChange={(event) => setText(event.target.value)} />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <PromptInput.Button iconOnly aria-label="Add files">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </PromptInput.Button>
            <ModelSelector.Root>
              <ModelSelector.Trigger aria-label={`Permissions: ${mode}`}>{mode}</ModelSelector.Trigger>
              <ModelSelector.Popup>
                <ModelSelector.Group>
                  <ModelSelector.Label>How should the agent ask for approval?</ModelSelector.Label>
                  <ModelSelector.RadioGroup value={mode} onValueChange={setMode}>
                    {modes.map((option) => (
                      <ModelSelector.Item key={option.name} value={option.name} description={option.description}>
                        {option.name}
                      </ModelSelector.Item>
                    ))}
                  </ModelSelector.RadioGroup>
                </ModelSelector.Group>
              </ModelSelector.Popup>
            </ModelSelector.Root>
          </PromptInput.Tools>
          <PromptInput.Actions>
            <Context.Root>
              <Context.Trigger value={84_300} max={200_000} />
              <Context.Popup>
                <Context.Header value="84.3K / 200K" />
                <Context.Bar value={84_300} max={200_000} />
              </Context.Popup>
            </Context.Root>
            <ModelSelector.Root>
              <ModelSelector.Trigger aria-label={`Model: ${model}, high effort`} icon={spark} detail="High">
                {model}
              </ModelSelector.Trigger>
              <ModelSelector.Popup align="end">
                <ModelSelector.RadioGroup value={model} onValueChange={setModel}>
                  {models.map((name) => (
                    <ModelSelector.Item key={name} value={name}>
                      {name}
                    </ModelSelector.Item>
                  ))}
                </ModelSelector.RadioGroup>
              </ModelSelector.Popup>
            </ModelSelector.Root>
            <PromptInput.Button iconOnly aria-label="Dictate">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden>
                <rect x="6" y="2" width="4" height="7.5" rx="2" stroke="currentColor" strokeWidth="1.25" />
                <path d="M3.75 7.5a4.25 4.25 0 0 0 8.5 0M8 11.75V14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
            </PromptInput.Button>
          </PromptInput.Actions>
          <PromptInput.Submit empty={!text.trim() && !files.length} disabled={!text.trim() && !files.length} />
        </PromptInput.Footer>
      </PromptInput.Root>
      {connect ? (
        <PromptInput.Bar side="bottom">
          <PromptInput.BarLabel>Connect your apps for better answers</PromptInput.BarLabel>
          <PromptInput.Button iconOnly aria-label="Dismiss" onClick={() => setConnect(false)}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </PromptInput.Button>
        </PromptInput.Bar>
      ) : null}
    </PromptInput.Frame>
  );
}
