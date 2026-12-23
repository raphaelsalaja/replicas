"use client";

import { useState, useSyncExternalStore } from "react";
import type { TokenSection } from "@/lib/details";
import { toHex } from "@/lib/hex";
import { PanelSection } from "./panel";
import { useStyle } from "./style-provider";

const SHOWN = 6;

const never = () => () => {};

// Only a browser can turn every kind of CSS colour into hex, so the value is empty until there is one.
function Value({ value, color, className }: { value: string; color?: boolean; className?: string }) {
  const hex = useSyncExternalStore(
    never,
    () => (color ? toHex(value) : value),
    () => (color ? "" : value),
  );
  return <span className={className}>{hex}</span>;
}

export function PanelTokens({ title, tokens, swatches }: TokenSection) {
  const { style } = useStyle();
  const [all, setAll] = useState(false);
  const [copied, setCopied] = useState<string>();

  const copy = async (name: string, light: string, dark: string) => {
    await navigator.clipboard.writeText(document.documentElement.dataset.theme === "dark" ? dark : light);
    setCopied(name);
    setTimeout(() => setCopied((current) => (current === name ? undefined : current)), 1500);
  };

  return (
    <PanelSection title={title}>
      <ul className="panel-tokens">
        {(all ? tokens : tokens.slice(0, SHOWN)).map(({ name, light, dark }) => (
          <li key={name}>
            <button
              type="button"
              className="field"
              title={light === dark ? light : `Light ${light}\nDark ${dark}`}
              onClick={() => copy(name, light, dark)}
            >
              {swatches && (
                <span className="field-swatch" data-style={style}>
                  <span style={{ background: `var(${name})` }} />
                </span>
              )}
              <span className="field-name">{name.slice(2)}</span>
              {copied === name ? (
                <span>Copied</span>
              ) : light === dark ? (
                <Value value={light} color={swatches} />
              ) : (
                <>
                  <Value className="light-only" value={light} color={swatches} />
                  <Value className="dark-only" value={dark} color={swatches} />
                </>
              )}
            </button>
          </li>
        ))}
      </ul>
      {tokens.length > SHOWN && (
        <button type="button" className="panel-more" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show Less" : `Show All ${tokens.length}`}
        </button>
      )}
    </PanelSection>
  );
}
