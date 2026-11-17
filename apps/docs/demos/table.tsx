"use client";

import { Badge, Table } from "@replicas/ui";

const rows = [
  { id: "ENG-142", title: "Fix sync on reconnect", status: "In Progress", variant: "warning" },
  { id: "ENG-138", title: "Add billing export", status: "Done", variant: "success" },
  { id: "ENG-131", title: "Crash on empty project", status: "Backlog", variant: "default" },
];

export default function TableDemo() {
  return (
    <Table.Root style={{ width: "100%" }}>
      <Table.Header>
        <Table.Row>
          <Table.Head>ID</Table.Head>
          <Table.Head>Title</Table.Head>
          <Table.Head>Status</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.id}>
            <Table.Cell>{row.id}</Table.Cell>
            <Table.Cell>{row.title}</Table.Cell>
            <Table.Cell>
              <Badge variant={row.variant}>{row.status}</Badge>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
