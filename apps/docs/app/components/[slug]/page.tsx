import type { Metadata } from "next";
import { Demo } from "@/components/demo";
import { getComponent, getComponents } from "@/lib/docs";

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title };
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug, title, subtitle, anatomy } = await getComponent((await params).slug);

  return (
    <>
      <main className="content">
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
        <a className="source" href={`https://base-ui.com/react/components/${slug}`}>
          View on Base UI
        </a>

        <Demo slug={slug} />

        {anatomy ? (
          <>
            <h2 id="anatomy">Anatomy</h2>
            <p>Import the component and assemble its parts:</p>
            <div className="code-block">
              <div className="code-header">Anatomy</div>
              <pre className="code">{anatomy}</pre>
            </div>
          </>
        ) : null}
      </main>
      <aside className="toc" aria-label="On this page">
        <a href="#">(Top)</a>
        <a href="#demo">Demo</a>
        {anatomy ? <a href="#anatomy">Anatomy</a> : null}
      </aside>
    </>
  );
}
