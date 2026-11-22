import { Button as BaseButton } from "@base-ui/react/button";
import { type ComponentProps, useEffect, useState } from "react";
import { join } from "./utils";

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

type CopyProps = Omit<BaseButton.Props, "className" | "value"> & { className?: string; value: string };

function Copy({ className, value, onClick, ...props }: CopyProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <BaseButton
      className={join("ui-code-block-copy", className)}
      aria-label={copied ? "Copied" : "Copy code"}
      data-copied={copied || undefined}
      onClick={(event) => {
        onClick?.(event);
        navigator.clipboard.writeText(value).then(() => setCopied(true));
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
    </BaseButton>
  );
}

type ContentProps = Omit<ComponentProps<"pre">, "children"> & {
  children: string;
  lineNumbers?: boolean;
  wrap?: boolean;
};

function Content({ className, children, lineNumbers = false, wrap = false, ...props }: ContentProps) {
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
                {line}
                {"\n"}
              </span>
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
