"use client";

import { Button, Popover } from "@replicas/ui";

export default function PopoverDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button>Project status</Button>} />
      <Popover.Popup>
        <Popover.Title>Mobile app launch</Popover.Title>
        <Popover.Description>
          On track. 12 of 18 issues done, next milestone is the public beta on Dec 3.
        </Popover.Description>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
          <Popover.Close render={<Button size="small">Done</Button>} />
        </div>
      </Popover.Popup>
    </Popover.Root>
  );
}
