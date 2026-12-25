"use client";

import { useState, useSyncExternalStore } from "react";
import type { TokenSection } from "@/lib/details";
import { toHex } from "@/lib/hex";
import { Field } from "./field";
import { PanelSection } from "./panel-section";
import { useStyle } from "./style-provider";

const SHOWN = 6;

const never = () => () => {};

// The first of a list of fonts is the one that names it.
const short = (value: string) => value.match(/^(["'])(.+?)\1,/)?.[2] ?? value;

// Only a browser can turn every kind of CSS colour into hex, so the value is empty until there is one.
function Value({ value, color, className }: { value: string; color?: boolean; className?: string }) {
  const hex = useSyncExternalStore(
    never,
    () => (color ? toHex(value) : short(value)),
    () => (color ? "" : short(value)),
  );
  return <span className={className}>{hex}</span>;
}

export function PanelTokens({ title, tokens, swatches }: TokenSection) {
  const { style } = useStyle();
  const [all, setAll] = useState(false);

  return (
    <PanelSection title={title}>
      <ul className="panel-tokens">
        {(all ? tokens : tokens.slice(0, SHOWN)).map(({ name, light, dark }) => (
          <li key={name}>
            <Field
              label={name.slice(2)}
              title={light === dark ? light : `Light ${light}\nDark ${dark}`}
              copy={() => (document.documentElement.dataset.theme === "dark" ? dark : light)}
              swatch={
                swatches && (
                  <span className="field-swatch" data-style={style}>
                    <span style={{ background: `var(${name})` }} />
                  </span>
                )
              }
            >
              {light === dark ? (
                <Value value={light} color={swatches} />
              ) : (
                <>
                  <Value className="light-only" value={light} color={swatches} />
                  <Value className="dark-only" value={dark} color={swatches} />
                </>
              )}
            </Field>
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
