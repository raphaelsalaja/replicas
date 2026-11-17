import * as ui from "@replicas/ui";
import type { Metadata } from "next";
import { ApiReference, partId } from "@/components/api-reference";
import { CodeBlock } from "@/components/code-block";
import { Demo } from "@/components/demo";
import { Examples } from "@/components/examples";
import { Installation } from "@/components/installation";
import { Toc } from "@/components/toc";
import { getComponent, getComponents, getDemoCode, getExamples } from "@/lib/docs";

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title };
}

const exportName = (slug: string) => slug.replace(/(^|-)([a-z])/g, (_, __, letter: string) => letter.toUpperCase());

const exported = (slug: string, part: string) => {
  const name = exportName(slug);
  const value = (ui as Record<string, unknown>)[name];
  if (typeof value === "function") return part === name || part === "Root";
  return part === name || (typeof value === "object" && value !== null && part in value);
};

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const [{ title, subtitle, anatomy, parts: allParts, source }, demoCode, examples] = await Promise.all([
    getComponent(slug),
    getDemoCode(slug),
    getExamples(slug),
  ]);
  const parts = allParts.filter(({ name }) => exported(slug, name));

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

        <h2 id="installation">Installation</h2>
        <Installation name={exportName(slug)} />

        {anatomy ? (
          <>
            <h2 id="usage">Usage</h2>
            <p>Import the component and assemble its parts.</p>
            <CodeBlock code={anatomy} />
          </>
        ) : null}

        <Examples slug={slug} examples={examples} />

        {parts.length ? (
          <>
            <h2 id="api-reference">API Reference</h2>
            <ApiReference parts={parts} />
          </>
        ) : null}
      </main>
      <Toc
        slug={slug}
        examples={examples}
        before={[
          { id: "installation", title: "Installation" },
          ...(anatomy ? [{ id: "usage", title: "Usage" }] : []),
        ]}
        after={
          parts.length
            ? [
                {
                  id: "api-reference",
                  title: "API Reference",
                  children: parts.map(({ name }) => ({ id: partId(name), title: name })),
                },
              ]
            : []
        }
      />
    </>
  );
}
