"use client";

import { LinkPreview } from "@replicas/ui";

const cover = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 126"><rect width="240" height="126" fill="#f4f1ec"/><rect x="24" y="28" width="120" height="12" rx="3" fill="#2b2b2b"/><rect x="24" y="50" width="160" height="8" rx="2" fill="#b9b3aa"/><rect x="24" y="64" width="136" height="8" rx="2" fill="#b9b3aa"/><rect x="24" y="90" width="56" height="16" rx="8" fill="#2b2b2b"/></svg>',
)}`;

export default function LinkPreviewDemo() {
  return (
    <LinkPreview.Root href="https://example.com/guides/streaming" style={{ width: "100%", maxWidth: 520 }}>
      <LinkPreview.Media src={cover} />
      <LinkPreview.Content>
        <LinkPreview.Site icon="E">example.com</LinkPreview.Site>
        <LinkPreview.Title>Streaming responses from the edge</LinkPreview.Title>
        <LinkPreview.Description>
          How to stream model output to the browser token by token, with back-pressure and cancellation.
        </LinkPreview.Description>
      </LinkPreview.Content>
    </LinkPreview.Root>
  );
}
