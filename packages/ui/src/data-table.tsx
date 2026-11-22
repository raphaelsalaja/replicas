"use client";

import {
  type ColumnDef,
  createPaginatedRowModel,
  createSortedRowModel,
  type RowData,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { type ReactNode, useEffect, useMemo } from "react";
import { Checkbox } from "./checkbox";
import { Pagination } from "./pagination";
import { Table } from "./table";
import { join } from "./utils";

const features = tableFeatures({
  rowSortingFeature,
  rowSelectionFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, datetime: sortFn_datetime },
});

export type DataTableColumn<T> = {
  id: string;
  header: ReactNode;
  value?: (row: T) => string | number | Date | null | undefined;
  cell?: (row: T) => ReactNode;
  sortable?: boolean;
  align?: "start" | "end";
};

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowId: (row: T) => string;
  selectable?: boolean;
  onSelectionChange?: (ids: string[]) => void;
  pageSize?: number;
  empty?: ReactNode;
  variant?: string;
  className?: string;
  "aria-label"?: string;
};

const SELECT = "__select";

const icon = (d: string) => (
  <svg className="ui-data-table-sort-icon" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const sortIcons = {
  none: icon("M5 6.5 8 3.5l3 3M5 9.5l3 3 3-3"),
  asc: icon("M8 12.5v-9M4.5 7 8 3.5 11.5 7"),
  desc: icon("M8 3.5v9M4.5 9 8 12.5 11.5 9"),
};

export function DataTable<T extends RowData>({
  columns,
  data,
  getRowId,
  selectable,
  onSelectionChange,
  pageSize,
  empty = "No results.",
  variant,
  className,
  "aria-label": ariaLabel,
}: DataTableProps<T>) {
  const byId = useMemo(() => new Map(columns.map((column) => [column.id, column])), [columns]);
  const defs = useMemo<ColumnDef<typeof features, T>[]>(
    () => [
      ...(selectable ? [{ id: SELECT, enableSorting: false }] : []),
      ...columns.map((column) => ({
        id: column.id,
        accessorFn: column.value,
        enableSorting: Boolean(column.sortable && column.value),
      })),
    ],
    [columns, selectable],
  );

  const table = useTable({
    features,
    columns: defs,
    data,
    getRowId,
    enableRowSelection: Boolean(selectable),
    manualPagination: !pageSize,
    initialState: { pagination: { pageIndex: 0, pageSize: pageSize ?? 10 } },
  });

  const { rowSelection, pagination } = table.state;
  const selected = Object.keys(rowSelection).filter((id) => rowSelection[id]);
  const selectedKey = selected.join(",");

  useEffect(() => {
    onSelectionChange?.(selectedKey ? selectedKey.split(",") : []);
  }, [selectedKey, onSelectionChange]);

  const rows = table.getRowModel().rows;
  const total = data.length;
  const pageCount = pageSize ? table.getPageCount() : 1;
  const first = pagination.pageIndex * pagination.pageSize + 1;
  const last = Math.min(first + rows.length - 1, total);

  return (
    <div className={join("ui-data-table", className)} data-selectable={selectable || undefined}>
      <Table.Root variant={variant} aria-label={ariaLabel}>
        <Table.Header>
          {table.getHeaderGroups().map((group) => (
            <Table.Row key={group.id}>
              {group.headers.map((header) => {
                if (header.id === SELECT) {
                  return (
                    <Table.Head key={header.id} className="ui-data-table-select">
                      <Checkbox
                        aria-label="Select all rows"
                        checked={table.getIsAllPageRowsSelected()}
                        indeterminate={table.getIsSomePageRowsSelected()}
                        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
                      />
                    </Table.Head>
                  );
                }
                const column = byId.get(header.id);
                const sorted = header.column.getIsSorted();
                return (
                  <Table.Head
                    key={header.id}
                    data-align={column?.align}
                    aria-sort={
                      header.column.getCanSort()
                        ? sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : "none"
                        : undefined
                    }
                  >
                    {header.column.getCanSort() ? (
                      <button
                        type="button"
                        className="ui-data-table-sort"
                        data-sorted={sorted || undefined}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {column?.align === "end" && sortIcons[sorted || "none"]}
                        {column?.header}
                        {column?.align !== "end" && sortIcons[sorted || "none"]}
                      </button>
                    ) : (
                      column?.header
                    )}
                  </Table.Head>
                );
              })}
            </Table.Row>
          ))}
        </Table.Header>
        <Table.Body>
          {rows.length === 0 ? (
            <Table.Row>
              <Table.Cell className="ui-data-table-empty" colSpan={defs.length}>
                {empty}
              </Table.Cell>
            </Table.Row>
          ) : (
            rows.map((row) => (
              <Table.Row key={row.id} data-selected={row.getIsSelected() || undefined}>
                {row.getAllCells().map((cell) => {
                  if (cell.column.id === SELECT) {
                    return (
                      <Table.Cell key={cell.id} className="ui-data-table-select">
                        <Checkbox
                          aria-label="Select row"
                          checked={row.getIsSelected()}
                          onCheckedChange={(checked) => row.toggleSelected(checked)}
                        />
                      </Table.Cell>
                    );
                  }
                  const column = byId.get(cell.column.id);
                  const value = column?.value?.(row.original);
                  return (
                    <Table.Cell key={cell.id} data-align={column?.align}>
                      {column?.cell ? column.cell(row.original) : value instanceof Date ? value.toLocaleDateString() : value}
                    </Table.Cell>
                  );
                })}
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table.Root>
      {(selectable || pageCount > 1) && (
        <div className="ui-data-table-footer">
          <span className="ui-data-table-summary">
            {selectable && selected.length > 0
              ? `${selected.length} of ${total} selected`
              : total === 0
                ? "0 rows"
                : `${first}–${last} of ${total}`}
          </span>
          {pageCount > 1 && (
            <Pagination
              page={pagination.pageIndex + 1}
              pageCount={pageCount}
              onPageChange={(page) => table.setPageIndex(page - 1)}
            />
          )}
        </div>
      )}
    </div>
  );
}
