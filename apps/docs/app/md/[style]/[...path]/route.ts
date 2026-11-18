import { getComponents } from "@/lib/docs";
import { foundationPages, isFoundationSlug } from "@/lib/foundation-pages";
import { componentMarkdown, foundationMarkdown, quickStartMarkdown } from "@/lib/markdown";
import { markdown } from "@/lib/respond";
import { siteUrl } from "@/lib/site";
import { isStyleId, styleIds } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  const components = await getComponents();
  const pages = [
    ["overview", "quick-start"],
    ...Object.keys(foundationPages).map((slug) => ["foundations", slug]),
    ...components.map(({ slug }) => ["components", slug]),
  ];
  return styleIds.flatMap((style) => pages.map((path) => ({ style, path })));
}

export async function GET(_: Request, { params }: RouteContext<"/md/[style]/[...path]">) {
  const { style, path } = await params;
  const [section, slug] = path;
  if (!isStyleId(style)) return new Response("Not found", { status: 404 });

  if (section === "overview" && slug === "quick-start") return markdown(await quickStartMarkdown(siteUrl));
  if (section === "foundations" && isFoundationSlug(slug)) return markdown(await foundationMarkdown(style, slug));
  if (section === "components" && (await getComponents()).some((component) => component.slug === slug))
    return markdown(await componentMarkdown(style, slug, siteUrl));
  return new Response("Not found", { status: 404 });
}
