"use client";

import { useState } from "react";
import { styles } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { useStyle } from "./style-provider";

const LIMIT = 9000;

const cursorLink = (text: string) => `cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(text)}`;

type ActionsProps = { url: string; task: string; text: string; origin: string; copy?: boolean };

function Actions({ url, task, text, origin, copy: copyable = true }: ActionsProps) {
  const [copied, setCopied] = useState(false);
  const prompt = encodeURIComponent(text).length <= LIMIT ? text : `${task} Follow the spec at ${origin}${url}`;

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="agent-actions">
      {copyable && (
        <button type="button" onClick={copy}>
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

export function PageActions({ page, task, text, origin }: { page: string; task: string; text: string; origin: string }) {
  const { style } = useStyle();
  return (
    <Actions url={`${page}.md?style=${style}`} task={task.replace("{app}", styles[style].name)} text={text} origin={origin} />
  );
}

export function Prompt({ slug, title, text, origin }: { slug: string; title: string; text: string; origin: string }) {
  const { style } = useStyle();
  const { name } = styles[style];

  return (
    <>
      <p>
        Hand this to your agent to build the {title} in the {name} style. It carries the measured tokens, CSS and
        structure.
      </p>
      <CodeBlock code={text} className="prompt-block" plain />
      <Actions
        url={`/components/${slug}.md?style=${style}`}
        task={`Build a ${title} in this project that looks and behaves like ${name}'s.`}
        text={text}
        origin={origin}
        copy={false}
      />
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
