import type { Metadata } from "next";
import { Prompt } from "@/components/agent-actions";
import { Demo } from "@/components/demo";
import { Examples } from "@/components/examples";
import { Toc } from "@/components/toc";
import { getComponent, getComponents, getDemoCode, getExamples } from "@/lib/docs";

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title };
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const [{ title, subtitle, source }, demoCode, examples] = await Promise.all([
    getComponent(slug),
    getDemoCode(slug),
    getExamples(slug),
  ]);

  return (
    <>
      <main className="content">
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
        {source === "base-ui" ? (
          <a className="source" href={`https://base-ui.com/react/components/${slug}`}>
            View on Base UI
          </a>
        ) : (
          <span className="source">Built on Base UI primitives</span>
        )}

        <Demo slug={slug} code={demoCode} />

        <h2 id="prompt">Prompt</h2>
        <Prompt slug={slug} title={title} />

        <Examples slug={slug} examples={examples} />
      </main>
      <Toc slug={slug} examples={examples} before={[{ id: "prompt", title: "Prompt" }]} />
    </>
  );
}
