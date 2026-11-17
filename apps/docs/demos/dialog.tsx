"use client";

import { Button, Dialog } from "@replicas/ui";

export default function DialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="primary">New issue</Button>} />
      <Dialog.Popup>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: "18px 18.5px 12px" }}>
          <Dialog.Title>Delete issue?</Dialog.Title>
          <Dialog.Description style={{ margin: 0 }}>
            This issue and its comments will be removed for everyone in the workspace.
          </Dialog.Description>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "12px" }}>
          <Dialog.Close render={<Button>Cancel</Button>} />
          <Dialog.Close render={<Button variant="primary">Delete</Button>} />
        </div>
      </Dialog.Popup>
    </Dialog.Root>
  );
}
