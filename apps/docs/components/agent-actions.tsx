"use client";

import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { useState } from "react";
import { styles } from "@/lib/styles";
import { ChevronDownIcon } from "./icons";
import { useStyle } from "./style-provider";

const LIMIT = 9000;

const cursorLink = (text: string) => `cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(text)}`;

type PageActionsProps = {
  page: string;
  // Where the same prompt is served as Markdown.
  source: string;
  task: string;
  text: string;
  origin: string;
  links?: { href: string; label: string }[];
  // A terminal command that installs what the page shows.
  install?: string;
};

export function PageActions({ page, source, task, text, origin, links = [], install }: PageActionsProps) {
  const { style } = useStyle();
  const [copied, setCopied] = useState<string | null>(null);
  const instruction = `${task.replace("{app}", styles[style].name)} Follow the spec at ${origin}${source}`;
  const prompt = encodeURIComponent(text).length <= LIMIT ? text : instruction;

  const copy = async (value: string, label: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="split-button">
      <button type="button" className="docs-button" data-variant="primary" onClick={() => copy(text, "Copied")}>
        <span className="copy-label" data-copied={copied ? "" : undefined}>
          <span>Copy Prompt</span>
          {copied && <span>{copied}</span>}
        </span>
      </button>
      <Menu>
        <MenuTrigger className="docs-button" data-variant="primary" aria-label="More Actions">
          <ChevronDownIcon />
        </MenuTrigger>
        <MenuContent className="menu" sideOffset={6} align="end">
          <MenuItem className="menu-item" onClick={() => copy(`${window.location.origin}${page}?style=${style}`, "Link Copied")}>
            Copy Link
          </MenuItem>
          {install && (
            <MenuItem className="menu-item" onClick={() => copy(install, "Command Copied")}>
              Copy Install Command
            </MenuItem>
          )}
          <MenuItem className="menu-item" render={<a href={cursorLink(prompt)} />}>
            Open in Cursor
          </MenuItem>
          <MenuItem className="menu-item" render={<a href={source} target="_blank" rel="noreferrer" />}>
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
