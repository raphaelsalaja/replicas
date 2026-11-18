"use client";

import { useEffect, useState } from "react";
import { styles } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { useStyle } from "./style-provider";

const LIMIT = 9000;

function useOrigin() {
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  return origin;
}

function useMarkdown(url: string) {
  const [text, setText] = useState<string>();
  useEffect(() => {
    let current = true;
    setText(undefined);
    fetch(url)
      .then((response) => response.text())
      .then((body) => current && setText(body));
    return () => {
      current = false;
    };
  }, [url]);
  return text;
}

const cursorLink = (text: string) => `cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(text)}`;

function Actions({ url, task, text, copy: copyable = true }: { url: string; task: string; text?: string; copy?: boolean }) {
  const origin = useOrigin();
  const [copied, setCopied] = useState(false);
  const prompt =
    text && encodeURIComponent(text).length <= LIMIT ? text : `${task} Follow the spec at ${origin}${url}`;

  const copy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="agent-actions">
      {copyable && (
        <button type="button" onClick={copy} disabled={!text}>
          {copied ? "Copied" : "Copy Markdown"}
        </button>
      )}
      <a href={cursorLink(prompt)}>Open in Cursor</a>
      <a href={url} target="_blank" rel="noreferrer">
        View as Markdown
      </a>
    </div>
  );
}

export function PageActions({ page, task }: { page: string; task: string }) {
  const { style } = useStyle();
  const url = `${page}.md?style=${style}`;
  return <Actions url={url} task={task.replace("{app}", styles[style].name)} text={useMarkdown(url)} />;
}

export function Prompt({ slug, title }: { slug: string; title: string }) {
  const { style } = useStyle();
  const { name } = styles[style];
  const url = `/components/${slug}.md?style=${style}`;
  const text = useMarkdown(url);

  return (
    <>
      <p>
        Hand this to your agent to build the {title} in the {name} style. It carries the measured tokens, CSS and
        structure.
      </p>
      <CodeBlock code={text ?? "Loading…"} className="prompt-block" plain />
      <Actions
        url={url}
        task={`Build a ${title} in this project that looks and behaves like ${name}'s.`}
        text={text}
        copy={false}
      />
    </>
  );
}

export function SkillInstall() {
  const { style } = useStyle();
  const origin = useOrigin();
  const name = `${style}-style`;
  const url = `${origin}/skills/${style}/SKILL.md`;

  return (
    <>
      <p>
        Each style is also a skill that teaches your agent the whole look: brand, tokens and a recipe for every
        component. Install the {styles[style].name} skill into a project with:
      </p>
      <CodeBlock code={`mkdir -p .cursor/skills/${name}\ncurl -fsSL ${url} -o .cursor/skills/${name}/SKILL.md`} plain />
      <div className="agent-actions">
        <a href={`/skills/${style}/SKILL.md`} download="SKILL.md">
          Download SKILL.md
        </a>
        <a href={cursorLink(`Install the ${styles[style].name} style skill: save ${url} to .cursor/skills/${name}/SKILL.md.`)}>
          Open in Cursor
        </a>
      </div>
    </>
  );
}
