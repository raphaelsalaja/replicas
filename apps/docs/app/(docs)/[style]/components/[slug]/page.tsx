import type { Metadata } from "next";
import { PageActions } from "@/components/agent-actions";
import { Examples } from "@/components/examples";
import { LazyDemo, LazyExample } from "@/components/lazy-demo";
import { PageHeader } from "@/components/page-header";
import { Pager } from "@/components/pager";
import { Playground } from "@/components/playground";
import { StyleMenu } from "@/components/style-switcher";
import { Toc } from "@/components/toc";
import { componentGroupOf } from "@/lib/component-groups";
import { getComponent, getComponents, getExamples } from "@/lib/docs";
import { describeFidelity, fidelityLabel, getFidelity, styleOptions } from "@/lib/fidelity";
import { anchor, hasFeature } from "@/lib/manifests";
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
  const [{ title, subtitle, docs }, examples, prompt, fidelity, options] = await Promise.all([
    getComponent(slug),
    getExamples(slug),
    componentMarkdown(style, slug, siteUrl),
    getFidelity(style, slug),
    styleOptions(slug),
  ]);
  const { name } = styles[style];
  const crumbs = ["Components", componentGroupOf(slug)];

  if (!fidelity)
    return (
      <main className="content">
        <PageHeader
          title={title}
          subtitle={subtitle}
          note={`${name} has no ${title}. Pick a style that has one.`}
          crumbs={crumbs}
        >
          <StyleMenu options={options} />
        </PageHeader>
      </main>
    );

  const statics = examples
    .filter(({ feature }) => !feature || hasFeature(style, slug, feature))
    .map(({ name: example, title: heading }) => ({
      id: anchor(heading),
      title: heading,
      node: <LazyExample slug={slug} name={example} />,
    }));

  return (
    <>
      <main className="content">
        <PageHeader
          title={`${name} ${title}`}
          subtitle={subtitle}
          badge={fidelityLabel(fidelity)}
          crumbs={crumbs}
          action={
            <PageActions
              slug={slug}
              page={`/components/${slug}`}
              task={`Build a ${title} in this project that looks and behaves like {app}'s.`}
              text={prompt}
              origin={siteUrl}
              subject={`${name} ${title}`}
              links={docs ? [{ href: docs, label: "ui-sdk Docs" }] : []}
            />
          }
        />

        <Playground slug={slug} options={options}>
          <LazyDemo slug={slug} />
        </Playground>
        <p className="demo-source">{describeFidelity(fidelity)}</p>

        <Examples slug={slug} statics={statics} />

        <Pager style={style} href={`/components/${slug}`} />
      </main>
      <Toc slug={slug} examples={statics.map(({ id: entry, title: heading }) => ({ id: entry, title: heading }))} before={[]} />
    </>
  );
}
