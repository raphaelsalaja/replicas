"use client";

import { useState } from "react";
import { styles } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { useStyle } from "./style-provider";

const LIMIT = 9000;

const cursorLink = (text: string) => `cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(text)}`;

type PageActionsProps = { page: string; task: string; text: string; origin: string; copyLabel?: string };

export function PageActions({ page, task, text, origin, copyLabel = "Copy Markdown" }: PageActionsProps) {
  const { style } = useStyle();
  const [copied, setCopied] = useState(false);
  const url = `${page}.md?style=${style}`;
  const instruction = task.replace("{app}", styles[style].name);
  const prompt = encodeURIComponent(text).length <= LIMIT ? text : `${instruction} Follow the spec at ${origin}${url}`;

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      <button type="button" onClick={copy}>
        {copied ? "Copied" : copyLabel}
      </button>
      <a href={cursorLink(prompt)}>Open in Cursor</a>
      <a href={url} target="_blank" rel="noreferrer">
        View as Markdown
      </a>
    </>
  );
}

export function SkillInstall({ origin }: { origin: string }) {
  const { style } = useStyle();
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
