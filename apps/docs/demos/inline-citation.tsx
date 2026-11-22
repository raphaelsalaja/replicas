"use client";

import { InlineCitation } from "@replicas/ui";

export default function InlineCitationDemo() {
  return (
    <p style={{ maxWidth: 460, margin: 0, color: "var(--text-secondary)", lineHeight: 1.6 }}>
      CI installs with a frozen lockfile, so{" "}
      <InlineCitation.Root>
        <InlineCitation.Text>the install stops when package.json and the lockfile disagree</InlineCitation.Text>{" "}
        <InlineCitation.Trigger href="https://pnpm.io/cli/install">pnpm.io</InlineCitation.Trigger>
        <InlineCitation.Popup>
          <InlineCitation.Source
            url="https://pnpm.io/cli/install"
            title="pnpm install"
            description="In CI, installation fails if the lockfile needs updating."
          />
        </InlineCitation.Popup>
      </InlineCitation.Root>
      . Run the install locally and commit the lockfile.
    </p>
  );
}
