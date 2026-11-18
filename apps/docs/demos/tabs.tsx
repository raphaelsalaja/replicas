"use client";

import { Tabs } from "@replicas/ui";

export default function TabsDemo() {
  return (
    <Tabs.Root defaultValue="all" style={{ display: "flex", flexDirection: "column", gap: 12, width: 280 }}>
      <Tabs.List>
        <Tabs.Tab value="all">All files</Tabs.Tab>
        <Tabs.Tab value="recent">Recent</Tabs.Tab>
        <Tabs.Tab value="shared">Shared</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="all">128 files across 4 folders.</Tabs.Panel>
      <Tabs.Panel value="recent">23 files opened this week.</Tabs.Panel>
      <Tabs.Panel value="shared">14 files shared with you.</Tabs.Panel>
    </Tabs.Root>
  );
}
