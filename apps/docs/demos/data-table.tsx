"use client";

import { Badge, DataTable, type DataTableColumn } from "@replicas/ui";

type Invoice = { id: string; customer: string; status: string; variant: string; amount: number; date: Date };

const statuses = [
  { status: "Draft", variant: "default" },
  { status: "Pending", variant: "warning" },
  { status: "Sent", variant: "info" },
  { status: "Paid", variant: "success" },
  { status: "Overdue", variant: "error" },
];

const customers = [
  "Northwind Traders",
  "Bluebird Studio",
  "Fernway Labs",
  "Harbor & Co",
  "Oakline Media",
  "Pinecrest Health",
  "Quarry Design",
  "Redwood Supply",
  "Silverline Travel",
  "Tidewater Foods",
  "Upland Outdoors",
  "Willow Dental",
];

const invoices: Invoice[] = customers.map((customer, index) => ({
  id: `INV-${1042 - index * 3}`,
  customer,
  ...statuses[(index * 2) % statuses.length],
  amount: [120, 480, 960, 1500, 2400][(index * 3) % 5],
  date: new Date(2026, 10, 17 - index * 2),
}));

const columns: DataTableColumn<Invoice>[] = [
  { id: "id", header: "Invoice", value: (invoice) => invoice.id, sortable: true },
  { id: "customer", header: "Customer", value: (invoice) => invoice.customer, sortable: true },
  {
    id: "status",
    header: "Status",
    value: (invoice) => invoice.status,
    cell: (invoice) => <Badge variant={invoice.variant}>{invoice.status}</Badge>,
    sortable: true,
  },
  {
    id: "amount",
    header: "Amount",
    value: (invoice) => invoice.amount,
    cell: (invoice) => invoice.amount.toLocaleString("en-US", { style: "currency", currency: "USD" }),
    sortable: true,
    align: "end",
  },
  {
    id: "date",
    header: "Date",
    value: (invoice) => invoice.date,
    cell: (invoice) => invoice.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
    sortable: true,
    align: "end",
  },
];

export default function DataTableDemo() {
  return (
    <DataTable
      aria-label="Invoices"
      columns={columns}
      data={invoices}
      getRowId={(invoice) => invoice.id}
      selectable
      pageSize={5}
    />
  );
}
