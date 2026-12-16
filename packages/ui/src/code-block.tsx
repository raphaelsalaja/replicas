import { Button as SdkButton } from "@ui-sdk/react/button";
import { type ComponentProps, Fragment, type ReactNode } from "react";
import { join, useCopy } from "./utils";

function Root({ className, language, ...props }: ComponentProps<"div"> & { language?: string }) {
  return <div className={join("ui-code-block", className)} data-language={language} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-code-block-header", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-code-block-title", className)} {...props} />;
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-code-block-actions", className)} {...props} />;
}

type CopyProps = Omit<ComponentProps<typeof SdkButton>, "className" | "value"> & { className?: string; value: string };

function Copy({ className, value, onClick, ...props }: CopyProps) {
  const { copied, copy } = useCopy(value);

  return (
    <SdkButton
      className={join("ui-code-block-copy", className)}
      aria-label={copied ? "Copied" : "Copy code"}
      data-copied={copied || undefined}
      onClick={(event, details) => {
        onClick?.(event, details);
        copy();
      }}
      {...props}
    >
      {copied ? (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M4 8.5l2.5 2.5L12 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
          <path d="M10.5 3.5V3a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5.5a1 1 0 0 0 1 1h.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      )}
    </SdkButton>
  );
}

const keywords = new Set(
  "as async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof interface let new null of return static super switch this throw true try type typeof undefined var void while with yield".split(
    " ",
  ),
);

// The keywords that steer the program. Some themes colour them apart from the ones that declare things.
const control = new Set("as await break case catch continue default do else export finally for from if import return switch throw try while with yield".split(" "));

const pattern =
  /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|((?<=<\/?)[A-Za-z][\w.-]*(?=[\s/>]))|((?<=[\w"'/]>)[^<>{}=;()]+(?=<\/|\{))|(\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|((?<=\bconst )[A-Za-z_$][\w$]*)|([A-Za-z_$][\w$]*)|(=>|[=!]==?|&&|\|\||\?\?|=)/g;

function highlight(line: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(pattern)) {
    const [text, comment, string, tag, content, number, call, constant, word, operator] = match;
    const index = match.index ?? 0;
    // The words between two tags are prose, not code.
    if (content) continue;
    const token = comment
      ? "comment"
      : string
        ? "string"
        : tag
          ? "tag"
          : number
            ? "number"
            : call && !keywords.has(call)
              ? "function"
              : keywords.has(call ?? word)
                ? "keyword"
                : constant
                  ? "constant"
                  : operator
                    ? "operator"
                    : /^[A-Z]/.test(word ?? "")
                      ? "type"
                      : "variable";
    if (index > last) nodes.push(line.slice(last, index));
    nodes.push(
      <span key={index} className="ui-code-block-token" data-token={token} data-kind={token === "keyword" && control.has(text) ? "control" : undefined}>
        {text}
      </span>,
    );
    last = index + text.length;
  }
  if (last < line.length) nodes.push(line.slice(last));
  return nodes;
}

type ContentProps = Omit<ComponentProps<"pre">, "children"> & {
  children: string;
  lineNumbers?: boolean;
  wrap?: boolean;
  highlight?: boolean;
};

function Content({ className, children, lineNumbers = false, wrap = false, highlight: tokens = false, ...props }: ContentProps) {
  const render = (line: string) => (tokens ? highlight(line) : line);
  return (
    <pre
      className={join("ui-code-block-content", className)}
      data-line-numbers={lineNumbers || undefined}
      data-wrap={wrap || undefined}
      tabIndex={0}
      {...props}
    >
      <code>
        {lineNumbers
          ? children.split("\n").map((line, index) => (
              <span key={index} className="ui-code-block-line">
                {render(line)}
                {"\n"}
              </span>
            ))
          : tokens
            ? children.split("\n").map((line, index) => (
                <Fragment key={index}>
                  {index ? "\n" : null}
                  {render(line)}
                </Fragment>
              ))
            : children}
      </code>
    </pre>
  );
}

export const CodeBlock = {
  Root,
  Header,
  Title,
  Actions,
  Copy,
  Content,
};
