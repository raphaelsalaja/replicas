import Link from "next/link";
import { getNeighbours } from "@/lib/navigation";

export async function Pager({ href, compare }: { href: string; compare?: boolean }) {
  const { previous, next } = await getNeighbours(href, compare);
  if (!previous && !next) return null;

  return (
    <nav className="pager" aria-label="Previous and Next">
      {previous && (
        <Link href={previous.href} className="pager-link" rel="prev">
          <span className="pager-hint">Previous</span>
          {previous.label}
        </Link>
      )}
      {next && (
        <Link href={next.href} className="pager-link" data-next rel="next">
          <span className="pager-hint">Next</span>
          {next.label}
        </Link>
      )}
    </nav>
  );
}
