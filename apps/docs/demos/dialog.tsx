"use client";

import { Button, Dialog } from "@replicas/ui";

export default function DialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="primary">Remove member</Button>} />
      <Dialog.Popup>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: "18px 18.5px 12px" }}>
          <Dialog.Title>Remove Jordan Lee?</Dialog.Title>
          <Dialog.Description style={{ margin: 0 }}>
            They will lose access to every project and file in the workspace.
          </Dialog.Description>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "12px" }}>
          <Dialog.Close render={<Button>Cancel</Button>} />
          <Dialog.Close render={<Button variant="primary">Remove</Button>} />
        </div>
      </Dialog.Popup>
    </Dialog.Root>
  );
}
