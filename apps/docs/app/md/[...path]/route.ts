import type { NextRequest } from "next/server";
import { getComponents } from "@/lib/docs";
import { isFoundationSlug } from "@/lib/foundation-pages";
import { componentMarkdown, foundationMarkdown, quickStartMarkdown } from "@/lib/markdown";
import { markdown, requestStyle } from "@/lib/respond";

export async function GET(request: NextRequest, { params }: RouteContext<"/md/[...path]">) {
  const [section, slug] = (await params).path;
  const style = requestStyle(request);
  const origin = request.nextUrl.origin;

  if (section === "overview" && slug === "quick-start") return markdown(await quickStartMarkdown(origin));
  if (section === "foundations" && isFoundationSlug(slug)) return markdown(await foundationMarkdown(style, slug));
  if (section === "components" && (await getComponents()).some((component) => component.slug === slug))
    return markdown(await componentMarkdown(style, slug, origin));
  return new Response("Not found", { status: 404 });
}
