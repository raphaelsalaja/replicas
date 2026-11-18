"use client";

import { Badge, Table } from "@replicas/ui";

const rows = [
  { id: "INV-1042", description: "Pro plan, monthly", status: "Paid", variant: "success" },
  { id: "INV-1041", description: "Extra seats", status: "Pending", variant: "warning" },
  { id: "INV-1040", description: "Pro plan, monthly", status: "Refunded", variant: "default" },
];

export default function TableDemo() {
  return (
    <Table.Root style={{ width: "100%" }}>
      <Table.Header>
        <Table.Row>
          <Table.Head>Invoice</Table.Head>
          <Table.Head>Description</Table.Head>
          <Table.Head>Status</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.id}>
            <Table.Cell>{row.id}</Table.Cell>
            <Table.Cell>{row.description}</Table.Cell>
            <Table.Cell>
              <Badge variant={row.variant}>{row.status}</Badge>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
