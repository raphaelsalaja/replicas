"use client";

import { Menu } from "@base-ui/react/menu";
import { useState } from "react";
import { styles } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { ChevronDownIcon } from "./icons";
import { useStyle } from "./style-provider";

const LIMIT = 9000;

const cursorLink = (text: string) => `cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(text)}`;

type PageActionsProps = {
  page: string;
  task: string;
  text: string;
  origin: string;
  copyLabel?: string;
  links?: { href: string; label: string }[];
};

export function PageActions({ page, task, text, origin, copyLabel = "Copy Markdown", links = [] }: PageActionsProps) {
  const { style } = useStyle();
  const [copied, setCopied] = useState<string | null>(null);
  const url = `${page}.md?style=${style}`;
  const instruction = task.replace("{app}", styles[style].name);
  const prompt = encodeURIComponent(text).length <= LIMIT ? text : `${instruction} Follow the spec at ${origin}${url}`;

  const copy = async (value: string, label: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="split-button">
      <button type="button" className="button" onClick={() => copy(text, "Copied")}>
        {copied ?? copyLabel}
      </button>
      <Menu.Root>
        <Menu.Trigger className="button" aria-label="More Actions">
          <ChevronDownIcon />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="menu-positioner" sideOffset={6} align="end" collisionPadding={8}>
            <Menu.Popup className="menu">
              <Menu.Item className="menu-item" onClick={() => copy(`${window.location.origin}/${style}${page}`, "Link Copied")}>
                Copy Link
              </Menu.Item>
              <Menu.LinkItem className="menu-item" href={cursorLink(prompt)}>
                Open in Cursor
              </Menu.LinkItem>
              <Menu.LinkItem className="menu-item" href={url} target="_blank" rel="noreferrer">
                View as Markdown
              </Menu.LinkItem>
              {links.map(({ href, label }) => (
                <Menu.LinkItem key={href} className="menu-item" href={href} target="_blank" rel="noreferrer">
                  {label}
                </Menu.LinkItem>
              ))}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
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
        <a className="button" href={`/skills/${style}/SKILL.md`} download="SKILL.md">
          Download SKILL.md
        </a>
        <a
          className="button"
          href={cursorLink(`Install the ${styles[style].name} style skill: save ${url} to .cursor/skills/${name}/SKILL.md.`)}
        >
          Open in Cursor
        </a>
      </div>
    </>
  );
}
