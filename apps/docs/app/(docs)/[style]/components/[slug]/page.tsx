import type { Metadata } from "next";
import Link from "next/link";
import { PageActions } from "@/components/agent-actions";
import { PanelHead, PanelRows, PanelSection } from "@/components/panel";
import { PanelTokens } from "@/components/panel-tokens";
import { getTokensUsed } from "@/lib/details";
import { getComponent, getComponents } from "@/lib/docs";
import { describeFidelity, getFidelity } from "@/lib/fidelity";
import { axes, manifests } from "@/lib/manifests";
import { componentMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";
import { titleCase } from "@/lib/title-case";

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
  const [{ title, docs }, prompt, fidelity, tokens] = await Promise.all([
    getComponent(slug),
    componentMarkdown(style, slug, siteUrl),
    getFidelity(style, slug),
    getTokensUsed(style, slug),
  ]);
  const all = <Link href="/">View All</Link>;

  if (!fidelity)
    return <PanelHead title={title} aside={all} note={`${styles[style].name} has no ${title}. Pick a style that has one.`} />;

  const list = (values: string[]) => values.map((value) => titleCase(value.replace(/([a-z])([A-Z])/g, "$1-$2"))).join(", ");
  const features = manifests[style][slug]?.features ?? [];
  const properties = [
    ...axes(style, slug).map(({ prop, values }) => ({ label: titleCase(prop), value: list(values) })),
    ...(features.length ? [{ label: "Options", value: list(features) }] : []),
  ];

  return (
    <>
      <PanelHead title={title} aside={all}>
      <PageActions
        page={`/components/${slug}`}
        source={`/components/${slug}.md?style=${style}`}
        task={`Build a ${title} in this project that looks and behaves like {app}'s.`}
        text={prompt}
        origin={siteUrl}
        links={docs ? [{ href: docs, label: "ui-sdk Docs" }] : []}
      />
      </PanelHead>
      <PanelSection title="Source">
        <p>{describeFidelity(fidelity)}</p>
      </PanelSection>
      {properties.length > 0 && (
        <PanelSection title="Properties">
          <PanelRows rows={properties} />
        </PanelSection>
      )}
      {tokens.map((section) => (
        <PanelTokens key={section.title} {...section} />
      ))}
    </>
  );
}
