import { skillMarkdown } from "@/lib/markdown";
import { markdown } from "@/lib/respond";
import { siteUrl } from "@/lib/site";
import { isStyleId, styleIds } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

export async function GET(_: Request, { params }: RouteContext<"/skills/[style]/SKILL.md">) {
  const { style } = await params;
  if (!isStyleId(style)) return new Response("Not found", { status: 404 });
  return markdown(await skillMarkdown(style, siteUrl));
}
