import Link from "next/link";
import { getNeighbours } from "@/lib/navigation";
import type { StyleId } from "@/lib/styles";
import { PagerArrow } from "./icons";

export async function Pager({ style, href }: { style: StyleId; href: string }) {
  const { previous, next } = await getNeighbours(style, href);
  if (!previous && !next) return null;

  return (
    <nav className="pager" aria-label="Previous and Next">
      {previous && (
        <Link href={previous.href} className="pager-link" rel="prev">
          <span className="pager-hint">
            <PagerArrow />
            Previous
          </span>
          {previous.label}
        </Link>
      )}
      {next && (
        <Link href={next.href} className="pager-link" data-next rel="next">
          <span className="pager-hint">
            Next
            <PagerArrow />
          </span>
          {next.label}
        </Link>
      )}
    </nav>
  );
}
