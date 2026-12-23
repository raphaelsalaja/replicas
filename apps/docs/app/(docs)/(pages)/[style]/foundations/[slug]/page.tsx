import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FoundationView, type Slice } from "@/components/foundations";
import { Pager } from "@/components/pager";
import { getBrands } from "@/lib/brand";
import { foundationPages, isFoundationSlug } from "@/lib/foundation-pages";
import { getFoundation } from "@/lib/foundations";
import { foundationMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(foundationPages).map((slug) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/[style]/foundations/[slug]">): Promise<Metadata> {
  const { slug, style } = await params;
  return { title: isFoundationSlug(slug) ? `${styles[style as StyleId].name} ${foundationPages[slug].title}` : undefined };
}

export default async function FoundationPage({ params }: PageProps<"/[style]/foundations/[slug]">) {
  const { slug, style: id } = await params;
  if (!isFoundationSlug(slug)) notFound();
  const style = id as StyleId;
  const [foundation, identity, markdown] = await Promise.all([
    getFoundation(style),
    slug === "brand" ? getBrands().then((brands) => brands[style]) : undefined,
    foundationMarkdown(style, slug),
  ]);
  const data: Slice =
    slug === "brand"
      ? { brand: foundation.brand, families: foundation.typography.families, identity }
      : ({ [slug]: foundation[slug] } as Slice);
  return (
    <FoundationView
      slug={slug}
      data={data}
      markdown={markdown}
      origin={siteUrl}
      footer={<Pager style={style} href={`/foundations/${slug}`} />}
    />
  );
}
