import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageActions } from "@/components/agent-actions";
import { PanelHead } from "@/components/panel-head";
import { foundationPages, isFoundationSlug } from "@/lib/foundation-pages";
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
  const { slug, style } = await params;
  if (!isFoundationSlug(slug)) notFound();
  const { title, subtitle } = foundationPages[slug];

  return (
    <PanelHead title={title} aside={<Link href="/">View All</Link>} note={subtitle}>
      <PageActions
        page={`/foundations/${slug}`}
        source={`/foundations/${slug}.md?style=${style}`}
        task={`Use {app}'s ${title.toLowerCase()} in this project.`}
        text={await foundationMarkdown(style as StyleId, slug)}
        origin={siteUrl}
      />
    </PanelHead>
  );
}
