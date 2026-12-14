import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

type Status = "passed" | "failed" | "skipped" | "running";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-test-results", className)} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-test-results-header", className)} {...props} />;
}

function Summary({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-test-results-summary", className)} {...props} />;
}

function Count({ className, status, ...props }: ComponentProps<"span"> & { status: Status }) {
  return <span className={join("ui-test-results-count", className)} data-status={status} {...props} />;
}

function Duration({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-test-results-duration", className)} {...props} />;
}

type ProgressProps = ComponentProps<"div"> & { passed: number; failed?: number; skipped?: number };

function Progress({ className, passed, failed = 0, skipped = 0, ...props }: ProgressProps) {
  const total = passed + failed + skipped || 1;
  const segments = [
    ["passed", passed],
    ["failed", failed],
    ["skipped", skipped],
  ] as const;
  return (
    <div className={join("ui-test-results-progress", className)} aria-hidden {...props}>
      {segments.map(([status, count]) =>
        count ? (
          <span key={status} className="ui-test-results-segment" data-status={status} style={{ width: `${(count / total) * 100}%` }} />
        ) : null,
      )}
    </div>
  );
}

function Suites({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-test-results-suites", className)} {...props} />;
}

type SuiteProps = Omit<ComponentProps<typeof Collapsible>, "className"> & { className?: string; status?: Status };

function Suite({ className, status, ...props }: SuiteProps) {
  return <Collapsible className={join("ui-test-results-suite", className)} data-status={status} {...props} />;
}

type SuiteTriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "className"> & {
  className?: string;
  stats?: ReactNode;
};

function SuiteTrigger({ className, stats, children, ...props }: SuiteTriggerProps) {
  return (
    <CollapsibleTrigger className={join("ui-test-results-suite-trigger", className)} {...props}>
      <svg className="ui-test-results-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="ui-test-results-suite-name">{children as ReactNode}</span>
      {stats ? <span className="ui-test-results-suite-stats">{stats}</span> : null}
    </CollapsibleTrigger>
  );
}

function SuiteContent({ className, ...props }: Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & { className?: string }) {
  return <CollapsiblePanel className={join("ui-test-results-suite-content", className)} {...props} />;
}

const indicators: Record<Status, ReactNode> = {
  passed: <path d="M4.5 8.25l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
  failed: <path d="M5 5l6 6M11 5l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />,
  skipped: <path d="M5 8h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />,
  running: <circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.5" strokeDasharray="20 13" />,
};

type TestProps = ComponentProps<"div"> & { status: Status; duration?: ReactNode };

function Test({ className, status, duration, children, ...props }: TestProps) {
  return (
    <div className={join("ui-test-results-test", className)} data-status={status} {...props}>
      <svg className="ui-test-results-indicator" viewBox="0 0 16 16" fill="none" aria-hidden>
        {indicators[status]}
      </svg>
      <span className="ui-test-results-test-name">{children}</span>
      {duration ? <span className="ui-test-results-test-duration">{duration}</span> : null}
    </div>
  );
}

function ErrorMessage({ className, ...props }: ComponentProps<"pre">) {
  return <pre className={join("ui-test-results-error", className)} {...props} />;
}

export const TestResults = {
  Root,
  Header,
  Summary,
  Count,
  Duration,
  Progress,
  Suites,
  Suite,
  SuiteTrigger,
  SuiteContent,
  Test,
  Error: ErrorMessage,
};
