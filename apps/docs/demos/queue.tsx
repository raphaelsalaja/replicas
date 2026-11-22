"use client";

import { Queue } from "@replicas/ui";

export default function QueueDemo() {
  return (
    <Queue.Root style={{ width: "100%", maxWidth: 420 }}>
      <Queue.Section defaultOpen>
        <Queue.SectionTrigger count={3}>To do</Queue.SectionTrigger>
        <Queue.SectionContent>
          <Queue.List>
            <Queue.Item description="It's clipped by the overflow on the field.">
              Fix the focus ring on the select trigger
            </Queue.Item>
            <Queue.Item>Update the snapshots</Queue.Item>
            <Queue.Item description="Typing, clearing and keyboard selection.">Add tests for the combobox</Queue.Item>
          </Queue.List>
        </Queue.SectionContent>
      </Queue.Section>
      <Queue.Section>
        <Queue.SectionTrigger count={2}>Completed</Queue.SectionTrigger>
        <Queue.SectionContent>
          <Queue.List>
            <Queue.Item done>Write the migration guide</Queue.Item>
            <Queue.Item done>Add a changeset</Queue.Item>
          </Queue.List>
        </Queue.SectionContent>
      </Queue.Section>
    </Queue.Root>
  );
}
