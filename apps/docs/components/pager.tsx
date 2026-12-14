import Link from "next/link";
import { getNeighbours } from "@/lib/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

export async function Pager({ href }: { href: string }) {
  const { previous, next } = await getNeighbours(href);
  if (!previous && !next) return null;

  return (
    <nav className="pager" aria-label="Previous and Next">
      {previous && (
        <Link href={previous.href} className="pager-link" rel="prev">
          <span className="pager-hint">
            <ArrowLeftIcon />
            Previous
          </span>
          {previous.label}
        </Link>
      )}
      {next && (
        <Link href={next.href} className="pager-link" data-next rel="next">
          <span className="pager-hint">
            Next
            <ArrowRightIcon />
          </span>
          {next.label}
        </Link>
      )}
    </nav>
  );
}
