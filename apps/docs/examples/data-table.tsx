"use client";

import { DataTable, type DataTableColumn } from "@replicas/ui";

type Member = { email: string; name: string; role: string; seats: number };

const members: Member[] = [
  { email: "alex@acme.com", name: "Alex Rivera", role: "Admin", seats: 4 },
  { email: "jordan@acme.com", name: "Jordan Lee", role: "Member", seats: 1 },
  { email: "morgan@acme.com", name: "Morgan Chen", role: "Member", seats: 2 },
  { email: "sam@acme.com", name: "Sam Patel", role: "Guest", seats: 1 },
];

const memberColumns: DataTableColumn<Member>[] = [
  { id: "name", header: "Name", value: (member) => member.name, sortable: true },
  { id: "email", header: "Email", value: (member) => member.email },
  { id: "role", header: "Role", value: (member) => member.role, sortable: true },
  { id: "seats", header: "Seats", value: (member) => member.seats, sortable: true, align: "end" },
];

export function Sortable() {
  return <DataTable aria-label="Members" columns={memberColumns} data={members} getRowId={(member) => member.email} />;
}

export function Selectable() {
  return (
    <DataTable aria-label="Members" columns={memberColumns} data={members} getRowId={(member) => member.email} selectable />
  );
}

export function Empty() {
  return (
    <DataTable
      aria-label="Members"
      columns={memberColumns}
      data={[]}
      getRowId={(member) => member.email}
      empty="No members match this filter."
    />
  );
}
