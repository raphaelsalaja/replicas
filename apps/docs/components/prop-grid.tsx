"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { lookOf } from "@/lib/same";
import { Cell } from "./cell";
import { useFrame } from "./frame-context";
import { useTheme } from "./style-provider";

export type Props = Record<string, unknown>;
/**
 * One row or column: its label, the props it gives its cells, and the group it shares a bracket with. A `state` is
 * something that happens to a component, not a version of it someone would ask for.
 */
export type Item = { label?: string; group?: string; props?: Props; state?: boolean };

type PropGridProps = {
  title: string;
  rows?: Item[];
  columns?: Item[];
  /** Draws one cell from its row's and column's props. Null leaves it empty: the two don't go together. */
  children: (props: Props) => ReactNode;
  /** The code to copy for a cell whose picture isn't drawn with the component itself. */
  code?: (props: Props) => ReactNode;
};

const runs = (items: Item[]) =>
  items.flatMap((item, index) => {
    if (index > 0 && items[index - 1].group === item.group) return [];
    const end = items.findIndex((other, at) => at > index && other.group !== item.group);
    return [{ group: item.group, start: index, span: (end < 0 ? items.length : end) - index }];
  });

const isDefault = ({ label }: Item) => label === "default";
const labelsOf = (...items: Item[]) =>
  items.flatMap((item) => (isDefault(item) ? [] : [item.group, item.label])).filter((label) => label !== undefined);

// The rows and columns whose every cell looks as it does by default, because the app doesn't draw that state.
function findSame(table: HTMLTableElement, rows: Item[], columns: Item[]) {
  const looks = new Map<string, string>();
  const at = (row: number, column: number) => {
    const key = `${row}:${column}`;
    const cell = table.tBodies[0]?.rows[row]?.querySelectorAll(".cell")[column];
    if (!looks.has(key)) looks.set(key, cell?.childElementCount ? lookOf(cell) : "");
    return looks.get(key);
  };
  const matches = (items: Item[], others: Item[], read: (item: number, other: number) => string | undefined) => {
    const base = items.findIndex(isDefault);
    return items.flatMap((item, index) => {
      if (base < 0 || !item.state) return [];
      const drawn = others.flatMap((_, other) => (read(index, other) ? [other] : []));
      return drawn.length && drawn.every((other) => read(index, other) === read(base, other)) ? [index] : [];
    });
  };
  return { rows: matches(rows, columns, at), columns: matches(columns, rows, (column, row) => at(row, column)) };
}

const nothing = { rows: [] as number[], columns: [] as number[] };
const later = (run: () => void) => {
  if (typeof requestIdleCallback === "undefined") {
    const timer = setTimeout(run, 200);
    return () => clearTimeout(timer);
  }
  const idle = requestIdleCallback(run);
  return () => cancelIdleCallback(idle);
};

// Every state of a component side by side, labelled with the props that make it.
export function PropGrid({ title, rows: allRows = [{}], columns: allColumns = [{}], children, code = children }: PropGridProps) {
  const { compact } = useFrame();
  const shown = (items: Item[]) => (compact ? items.filter(({ state }) => !state) : items);
  const [rows, columns] = [shown(allRows), shown(allColumns)];
  const lead = [rows.some((row) => row.group), rows.some((row) => row.label)].filter(Boolean).length;
  const corner = lead > 0 && <td colSpan={lead} />;
  const groups = runs(rows);

  const theme = useTheme();
  const ref = useRef<HTMLTableElement>(null);
  const [same, setSame] = useState(nothing);
  useEffect(
    () =>
      later(() => {
        if (ref.current && [...rows, ...columns].some(({ state }) => state)) setSame(findSame(ref.current, rows, columns));
      }),
    [theme],
  );

  return (
    <table ref={ref} className="prop-grid" aria-label={title}>
      <thead>
        {columns.some((column) => column.group) && (
          <tr>
            {corner}
            {runs(columns).map(({ group, start, span }) => (
              <th key={start} scope="colgroup" colSpan={span} data-group="">
                {group}
              </th>
            ))}
          </tr>
        )}
        {columns.some((column) => column.label) && (
          <tr>
            {corner}
            {columns.map((column, index) => (
              <th key={index} scope="col" data-same={same.columns.includes(index) || undefined}>
                {column.label}
              </th>
            ))}
          </tr>
        )}
      </thead>
      <tbody>
        {rows.map((row, index) => {
          const group = groups.find(({ start }) => start === index);
          return (
            <tr key={index}>
              {row.group && group && (
                <th scope="rowgroup" rowSpan={group.span} data-group="">
                  {row.group}
                </th>
              )}
              {row.label && (
                <th scope="row" data-same={same.rows.includes(index) || undefined}>
                  {row.label}
                </th>
              )}
              {columns.map((column, at) => {
                const props = { ...column.props, ...row.props };
                const content = children(props);
                return (
                  <td key={at} data-empty={content === null || undefined}>
                    {content === null ? (
                      <div className="cell" />
                    ) : (
                      <Cell id={`${title}:${index}:${at}`} title={title} labels={labelsOf(row, column)} code={code(props)}>
                        {content}
                      </Cell>
                    )}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
