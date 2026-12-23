"use client";

import { useState } from "react";
import type { TokenSection } from "@/lib/details";
import { PanelSection } from "./panel";
import { useStyle } from "./style-provider";

const SHOWN = 6;
// Colours longer than a hex code go under their names, all of them together so the rows line up.
const SHORT = 9;

export function PanelTokens({ title, tokens, swatches }: TokenSection) {
  const { style } = useStyle();
  const [all, setAll] = useState(false);
  const stacked = swatches && tokens.some(({ light, dark }) => light.length > SHORT || dark.length > SHORT);

  return (
    <PanelSection title={title}>
      <ul className="panel-tokens" data-stacked={stacked || undefined}>
        {(all ? tokens : tokens.slice(0, SHOWN)).map(({ name, light, dark }) => (
          <li key={name}>
            {swatches && (
              <span className="panel-swatch" data-style={style}>
                <span style={{ background: `var(${name})` }} />
              </span>
            )}
            <div className="panel-token">
              <span title={name}>{name.slice(2)}</span>
              {light === dark ? (
                <span title={light}>{light}</span>
              ) : (
                <>
                  <span className="light-only" title={light}>
                    {light}
                  </span>
                  <span className="dark-only" title={dark}>
                    {dark}
                  </span>
                </>
              )}
            </div>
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
