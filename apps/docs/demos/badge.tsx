"use client";

import { Badge } from "@replicas/ui";

export default function BadgeDemo() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="success" dot>
        Active
      </Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="error">Failed</Badge>
      <Badge variant="info">3 new</Badge>
    </>
  );
}
