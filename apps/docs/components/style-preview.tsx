"use client";

import { Badge, Button, Input, Switch, Tabs } from "@replicas/ui";

export function StylePreview({ badge, toggle }: { badge: boolean; toggle: boolean }) {
  return (
    <div className="style-preview" inert>
      <Tabs.Root defaultValue="all">
        <Tabs.List>
          <Tabs.Tab value="all">All files</Tabs.Tab>
          <Tabs.Tab value="recent">Recent</Tabs.Tab>
          <Tabs.Tab value="shared">Shared</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
      <Input placeholder="Search by name" aria-label="Search by name" />
      <div className="style-preview-row">
        {badge && (
          <Badge variant="success" dot>
            Active
          </Badge>
        )}
        {toggle && (
          <label className="style-preview-switch">
            <Switch defaultChecked />
            Auto-save
          </label>
        )}
      </div>
      <div className="style-preview-row">
        <Button>Cancel</Button>
        <Button variant="primary">Save changes</Button>
      </div>
    </div>
  );
}
