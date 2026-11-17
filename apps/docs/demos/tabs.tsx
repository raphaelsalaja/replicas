"use client";

import { Tabs } from "@replicas/ui";

export default function TabsDemo() {
  return (
    <Tabs.Root defaultValue="all" style={{ display: "flex", flexDirection: "column", gap: 12, width: 280 }}>
      <Tabs.List>
        <Tabs.Tab value="all">All issues</Tabs.Tab>
        <Tabs.Tab value="active">Active</Tabs.Tab>
        <Tabs.Tab value="backlog">Backlog</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="all">128 issues across 4 projects.</Tabs.Panel>
      <Tabs.Panel value="active">23 issues in Todo or In Progress.</Tabs.Panel>
      <Tabs.Panel value="backlog">105 issues waiting to be triaged.</Tabs.Panel>
    </Tabs.Root>
  );
}
