import type { Part, Prop } from "@/lib/extras";

function Inline({ text }: { text: string }) {
  const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  return plain.split(/(`[^`]+`)/).map((chunk, index) =>
    chunk.startsWith("`") ? <code key={index}>{chunk.slice(1, -1)}</code> : chunk,
  );
}

function PropTable({ rows, label }: { rows: Prop[]; label: string }) {
  const hasDefault = rows.some((row) => row.default !== undefined);
  return (
    <div className="api-table">
      <table>
        <thead>
          <tr>
            <th>{label}</th>
            <th>Type</th>
            {hasDefault ? <th>Default</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <code className="api-name">{row.name}</code>
                <span className="api-description">
                  <Inline text={row.description} />
                </span>
              </td>
              <td>{row.type === "-" ? null : <code>{row.type}</code>}</td>
              {hasDefault ? <td>{row.default ? <code>{row.default}</code> : "–"}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const partId = (name: string) => `api-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export function ApiReference({ parts }: { parts: Part[] }) {
  return parts.map((part) => (
    <section key={part.name} className="api-part">
      <h3 id={partId(part.name)}>{part.name}</h3>
      {part.description ? (
        <p className="api-part-description">
          <Inline text={part.description} />
        </p>
      ) : null}
      {part.props.length ? <PropTable rows={part.props} label="Prop" /> : null}
      {part.attributes?.length ? <PropTable rows={part.attributes} label="Attribute" /> : null}
    </section>
  ));
}
