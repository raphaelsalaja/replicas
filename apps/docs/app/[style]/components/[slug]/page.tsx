import type { Metadata } from "next";
import Link from "next/link";
import { Prompt } from "@/components/agent-actions";
import { Demo } from "@/components/demo";
import { Examples } from "@/components/examples";
import { LazyDemo, LazyExample } from "@/components/lazy-demo";
import { Toc } from "@/components/toc";
import { getComponent, getComponents, getDemoCode, getExamples } from "@/lib/docs";
import { describeFidelity, getFidelity } from "@/lib/fidelity";
import { anchor, hasFeature } from "@/lib/manifests";
import { componentMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import type { StyleId } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[style]/components/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title };
}

export default async function ComponentPage({ params }: PageProps<"/[style]/components/[slug]">) {
  const { slug, style: id } = await params;
  const style = id as StyleId;
  const [{ title, subtitle, source }, demoCode, examples, prompt, fidelity] = await Promise.all([
    getComponent(slug),
    getDemoCode(slug),
    getExamples(slug),
    componentMarkdown(style, slug, siteUrl),
    getFidelity(style, slug),
  ]);
  const statics = examples
    .filter(({ feature }) => !feature || hasFeature(style, slug, feature))
    .map(({ name, title: heading, code }) => ({
      id: anchor(heading),
      title: heading,
      code,
      node: <LazyExample slug={slug} name={name} />,
    }));

  return (
    <>
      <main className="content">
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
        <div className="page-links">
          {source === "base-ui" ? (
            <a className="source" href={`https://base-ui.com/react/components/${slug}`}>
              View on Base UI
            </a>
          ) : (
            <span className="source">Built on Base UI primitives</span>
          )}
          <Link className="source" href={`/compare/${slug}`}>
            Compare Styles
          </Link>
        </div>
        {fidelity && (
          <p className="fidelity" data-source={fidelity.source}>
            {describeFidelity(fidelity)}
          </p>
        )}

        <Demo code={demoCode}>{demoCode ? <LazyDemo slug={slug} /> : undefined}</Demo>

        <h2 id="prompt">Prompt</h2>
        <Prompt slug={slug} title={title} text={prompt} origin={siteUrl} />

        <Examples slug={slug} statics={statics} />
      </main>
      <Toc
        slug={slug}
        examples={statics.map(({ id: entry, title: heading }) => ({ id: entry, title: heading }))}
        before={[{ id: "prompt", title: "Prompt" }]}
      />
    </>
  );
}
