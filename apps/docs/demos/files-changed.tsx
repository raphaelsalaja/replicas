"use client";

import { Button, FilesChanged } from "@replicas/ui";

export default function FilesChangedDemo() {
  return (
    <FilesChanged.Root style={{ width: "100%", maxWidth: 520 }}>
      <FilesChanged.Header>
        <FilesChanged.Title>4 files changed</FilesChanged.Title>
        <FilesChanged.Additions>128</FilesChanged.Additions>
        <FilesChanged.Deletions>36</FilesChanged.Deletions>
        <FilesChanged.Actions>
          <Button variant="ghost" size="small">
            Undo
          </Button>
          <Button size="small">Review</Button>
        </FilesChanged.Actions>
      </FilesChanged.Header>
      <FilesChanged.List>
        <FilesChanged.File path="apps/web/app/settings/page.tsx" additions={64} deletions={12} />
        <FilesChanged.File path="apps/web/lib/billing.ts" additions={41} deletions={18} />
        <FilesChanged.File path="packages/db/migrations/0042_plans.sql" change="added" additions={23} />
        <FilesChanged.File path="apps/web/lib/legacy-billing.ts" change="deleted" deletions={6} />
      </FilesChanged.List>
    </FilesChanged.Root>
  );
}
