import { Fragment } from "react";

const TOKENS = /(?<comment>\/\*.*?\*\/)|(?<string>"[^"]*")|(?<number>#[\da-f]+\b|(?<![\w-])-?\d*\.?\d+(?:%|[a-z]+)?)|(?<function>[a-z][\w-]*)(?=\()|(?<word>[a-z-][\w-]*)|(?<sign>[(),;:/])/gi;

// How many characters fit on a line that carries on from another.
const WIDTH = 20;

function Line({ text }: { text: string }) {
  const property = text.match(/^[\w-]+(?=:)/)?.[0] ?? "";
  const parts = [];
  let end = property.length;
  for (const match of text.slice(property.length).matchAll(TOKENS)) {
    const start = property.length + match.index;
    const kind = Object.entries(match.groups ?? {}).find(([, value]) => value)?.[0];
    parts.push(
      <Fragment key={start}>
        {text.slice(end, start)}
        <span data-token={kind} data-long={match[0].length > WIDTH || undefined}>
          {match[0]}
        </span>
      </Fragment>,
    );
    end = start + match[0].length;
  }

  return (
    <>
      {property && <span data-token="property">{property}</span>}
      {parts}
      {text.slice(end)}
    </>
  );
}

// Declarations only, which is all an inspected part has.
export function CssCode({ code }: { code: string }) {
  const lines = code.split("\n");

  return (
    <pre className="css-code">
      <code>
        {lines.map((text, index) => (
          <span key={index} className="css-line">
            <Line text={text} />
            {index < lines.length - 1 && "\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}
