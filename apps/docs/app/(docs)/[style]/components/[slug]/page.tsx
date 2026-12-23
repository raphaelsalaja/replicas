import type { Metadata } from "next";
import Link from "next/link";
import { PageActions } from "@/components/agent-actions";
import { PanelHead } from "@/components/panel-head";
import { getComponent, getComponents } from "@/lib/docs";
import { describeFidelity, getFidelity } from "@/lib/fidelity";
import { componentMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[style]/components/[slug]">): Promise<Metadata> {
  const { slug, style } = await params;
  const { title } = await getComponent(slug);
  return { title: `${styles[style as StyleId].name} ${title}` };
}

export default async function ComponentPage({ params }: PageProps<"/[style]/components/[slug]">) {
  const { slug, style: id } = await params;
  const style = id as StyleId;
  const [{ title, docs }, prompt, fidelity] = await Promise.all([
    getComponent(slug),
    componentMarkdown(style, slug, siteUrl),
    getFidelity(style, slug),
  ]);
  const all = <Link href="/">View All</Link>;

  if (!fidelity)
    return <PanelHead title={title} aside={all} note={`${styles[style].name} has no ${title}. Pick a style that has one.`} />;

  return (
    <PanelHead title={title} aside={all} note={describeFidelity(fidelity)}>
      <PageActions
        page={`/components/${slug}`}
        source={`/components/${slug}.md?style=${style}`}
        task={`Build a ${title} in this project that looks and behaves like {app}'s.`}
        text={prompt}
        origin={siteUrl}
        links={docs ? [{ href: docs, label: "ui-sdk Docs" }] : []}
      />
    </PanelHead>
  );
}
