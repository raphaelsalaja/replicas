"use client";

import { Context } from "@replicas/ui";

export default function ContextDemo() {
  return (
    <Context.Root>
      <Context.Trigger value={84_300} max={200_000} />
      <Context.Popup>
        <Context.Header value="84.3K / 200K" />
        <Context.Bar value={84_300} max={200_000} />
        <Context.Rows>
          <Context.Row label="Input" value="61.2K" />
          <Context.Row label="Output" value="9.8K" />
          <Context.Row label="Reasoning" value="13.3K" />
          <Context.Row label="Cache read" value="40.1K" />
        </Context.Rows>
        <Context.Footer>
          <span>Cost</span>
          <span>$0.42</span>
        </Context.Footer>
      </Context.Popup>
    </Context.Root>
  );
}
