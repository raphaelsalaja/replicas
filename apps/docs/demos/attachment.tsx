"use client";

import { Attachment } from "@replicas/ui";

export default function AttachmentDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Attachment.Root>
        <Attachment.Preview />
        <Attachment.Info>
          <Attachment.Name>quarterly-report.pdf</Attachment.Name>
          <Attachment.Meta>PDF · 2.4 MB</Attachment.Meta>
        </Attachment.Info>
        <Attachment.Remove label="Remove quarterly-report.pdf" />
      </Attachment.Root>
      <Attachment.Root>
        <Attachment.Preview />
        <Attachment.Name>schema.sql</Attachment.Name>
        <Attachment.Remove label="Remove schema.sql" />
      </Attachment.Root>
    </div>
  );
}
