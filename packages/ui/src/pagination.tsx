import type { ComponentProps } from "react";
import { join } from "./utils";

export type PaginationProps = Omit<ComponentProps<"nav">, "onChange"> & {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  siblings?: number;
  size?: string;
};

function range(page: number, count: number, siblings: number): (number | "gap")[] {
  const pages = new Set([1, count]);
  for (let i = page - siblings; i <= page + siblings; i++) if (i >= 1 && i <= count) pages.add(i);
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((value, index) => (index > 0 && value - sorted[index - 1] > 1 ? ["gap" as const, value] : [value]));
}

const chevron = (d: string) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Pagination({ className, page, pageCount, onPageChange, siblings = 1, size, ...props }: PaginationProps) {
  return (
    <nav aria-label="Pagination" className={join("ui-pagination", className)} data-size={size} {...props}>
      <button
        type="button"
        className="ui-pagination-button"
        data-direction="previous"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        {chevron("M9.5 4l-4 4 4 4")}
      </button>
      {range(page, pageCount, siblings).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="ui-pagination-gap" aria-hidden>
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className="ui-pagination-button"
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        className="ui-pagination-button"
        data-direction="next"
        aria-label="Next page"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        {chevron("M6.5 4l4 4-4 4")}
      </button>
    </nav>
  );
}
