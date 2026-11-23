"use client";

import { InlineCitation } from "@replicas/ui";

const page = (
  <svg viewBox="0 0 16 16" fill="none">
    <path d="M4 1.75h5.5L12.25 4.5v9.75H4z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    <path d="M9.25 1.75V4.75h3" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
  </svg>
);

export default function InlineCitationDemo() {
  return (
    <p style={{ maxWidth: 460, margin: 0, color: "var(--text-secondary)", lineHeight: 1.6 }}>
      CI installs with a frozen lockfile, so{" "}
      <InlineCitation.Root>
        <InlineCitation.Text>the install stops when package.json and the lockfile disagree</InlineCitation.Text>{" "}
        <InlineCitation.Trigger href="https://pnpm.io/cli/install" icon={page}>
          pnpm.io
        </InlineCitation.Trigger>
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
