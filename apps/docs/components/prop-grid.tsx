import type { ReactNode } from "react";

export type Props = Record<string, unknown>;
/** One row or column: its label, the props it gives its cells, and the group it shares a bracket with. */
export type Item = { label?: string; group?: string; props?: Props };

type PropGridProps = {
  title: string;
  rows?: Item[];
  columns?: Item[];
  /** Draws one cell from its row's and column's props. Null leaves it empty: the two don't go together. */
  children: (props: Props) => ReactNode;
};

const runs = (items: Item[]) =>
  items.flatMap((item, index) => {
    if (index > 0 && items[index - 1].group === item.group) return [];
    const end = items.findIndex((other, at) => at > index && other.group !== item.group);
    return [{ group: item.group, start: index, span: (end < 0 ? items.length : end) - index }];
  });

// Every state of a component side by side, labelled with the props that make it.
export function PropGrid({ title, rows = [{}], columns = [{}], children }: PropGridProps) {
  const lead = [rows.some((row) => row.group), rows.some((row) => row.label)].filter(Boolean).length;
  const corner = lead > 0 && <td colSpan={lead} />;
  const groups = runs(rows);

  return (
    <table className="prop-grid" aria-label={title}>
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
              <th key={index} scope="col">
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
              {row.label && <th scope="row">{row.label}</th>}
              {columns.map((column, at) => {
                const content = children({ ...column.props, ...row.props });
                return (
                  <td key={at} data-empty={content === null || undefined}>
                    {/* A picture of the state, so it takes no focus and no clicks. */}
                    <div inert>{content}</div>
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
