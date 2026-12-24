"use client";

import { pickVersion, type Version } from "@/lib/version";
import { CodeBlock } from "./code-block";

export function VersionDetails({ version: { title, labels, code } }: { version: Version }) {
  return (
    <section className="panel-section version" aria-label="Selected version">
      <h2>
        {title}
        <button type="button" className="panel-more" onClick={() => pickVersion()}>
          Clear
        </button>
      </h2>
      {labels.length > 0 && <p>{labels.join(", ")}</p>}
      <CodeBlock key={code} code={code} />
      <p>Copy Prompt now copies only this version.</p>
    </section>
  );
}
