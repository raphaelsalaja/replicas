"use client";

import { Pagination } from "@replicas/ui";
import { useState } from "react";

export default function PaginationDemo() {
  const [page, setPage] = useState(4);
  return <Pagination page={page} pageCount={12} onPageChange={setPage} />;
}
