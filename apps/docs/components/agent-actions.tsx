"use client";

import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { useState } from "react";
import { styles } from "@/lib/styles";
import { CodeBlock } from "./code-block";
import { ChevronDownIcon } from "./icons";
import { usePlayground } from "./playground";
import { useStyle } from "./style-provider";
import { StyleMenu } from "./style-switcher";

const LIMIT = 9000;

const cursorLink = (text: string) => `cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(text)}`;

type PageActionsProps = {
  page: string;
  task: string;
  text: string;
  origin: string;
  // What the main button copies, when the page is about one thing. It leads the page then.
  subject?: string;
  // The component whose demo settings go with the prompt.
  slug?: string;
  links?: { href: string; label: string }[];
};

export function PageActions({ page, task, text: base, origin, subject, slug, links = [] }: PageActionsProps) {
  const { style } = useStyle();
  const [copied, setCopied] = useState<string | null>(null);
  const variant = subject ? "primary" : undefined;
  const url = `/${style}${page}.md`;
  const playground = usePlayground(slug);
  const chosen = playground?.custom ? `Build this one first:\n\n\`\`\`tsx\n${playground.code(playground.settings)}\n\`\`\`` : "";
  const text = chosen ? base.replace("\n## ", () => `\n## Start Here\n\n${chosen}\n\n## `) : base;
  const instruction = `${task.replace("{app}", styles[style].name)}${chosen && ` ${chosen}`}`;
  const prompt = encodeURIComponent(text).length <= LIMIT ? text : `${instruction}${chosen ? "\n\n" : " "}Follow the spec at ${origin}${url}`;

  const copy = async (value: string, label: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="split-button">
      <button type="button" className="docs-button" data-variant={variant} onClick={() => copy(text, "Copied")}>
        <span className="copy-label" data-copied={copied ? "" : undefined}>
          <span>Copy{subject ? <span className="copy-subject"> {subject}</span> : " Markdown"}</span>
          {copied && <span>{copied}</span>}
        </span>
      </button>
      <Menu>
        <MenuTrigger className="docs-button" data-variant={variant} aria-label="More Actions">
          <ChevronDownIcon />
        </MenuTrigger>
        <MenuContent className="menu" sideOffset={6} align="end">
          <MenuItem className="menu-item" onClick={() => copy(`${window.location.origin}/${style}${page}`, "Link Copied")}>
            Copy Link
          </MenuItem>
          <MenuItem className="menu-item" render={<a href={cursorLink(prompt)} />}>
            Open in Cursor
          </MenuItem>
          <MenuItem className="menu-item" render={<a href={url} target="_blank" rel="noreferrer" />}>
            View as Markdown
          </MenuItem>
          {links.map(({ href, label }) => (
            <MenuItem key={href} className="menu-item" render={<a href={href} target="_blank" rel="noreferrer" />}>
              {label}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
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
      <StyleMenu />
      <CodeBlock
        title="Terminal"
        code={`mkdir -p .cursor/skills/${name}\ncurl -fsSL ${url} -o .cursor/skills/${name}/SKILL.md`}
        plain
      />
      <div className="agent-actions">
        <a className="docs-button" href={`/skills/${style}/SKILL.md`} download="SKILL.md">
          Download SKILL.md
        </a>
        <a
          className="docs-button"
          href={cursorLink(`Install the ${styles[style].name} style skill: save ${url} to .cursor/skills/${name}/SKILL.md.`)}
        >
          Open in Cursor
        </a>
      </div>
    </>
  );
}
