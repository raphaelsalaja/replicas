"use client";

import { Attachment } from "@replicas/ui";

const photo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Cdefs%3E%3ClinearGradient id='s' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23f6c9a8'/%3E%3Cstop offset='1' stop-color='%23f2e4d3'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='96' height='96' fill='url(%23s)'/%3E%3Ccircle cx='66' cy='30' r='10' fill='%23fff3e6'/%3E%3Cpath d='M0 70l26-22 18 14 16-12 36 28v18H0z' fill='%238aa58c'/%3E%3Cpath d='M0 80l30-16 24 12 18-8 24 12v16H0z' fill='%235f7f63'/%3E%3C/svg%3E";

export default function AttachmentDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
      <Attachment.Root type="image" kind="image">
        <Attachment.Preview src={photo} alt="Hillside at sunset" />
        <Attachment.Remove label="Remove hillside.png" />
      </Attachment.Root>
      <Attachment.Root kind="pdf">
        <Attachment.Preview extension="PDF" />
        <Attachment.Info>
          <Attachment.Name>quarterly-report.pdf</Attachment.Name>
          <Attachment.Meta>PDF · 2.4 MB</Attachment.Meta>
        </Attachment.Info>
        <Attachment.Remove label="Remove quarterly-report.pdf" />
      </Attachment.Root>
      <Attachment.Root kind="code">
        <Attachment.Preview extension="SQL" />
        <Attachment.Name>schema.sql</Attachment.Name>
        <Attachment.Remove label="Remove schema.sql" />
      </Attachment.Root>
    </div>
  );
}
