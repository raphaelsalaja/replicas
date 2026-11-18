import type { Metadata } from "next";
import Link from "next/link";
import { LazyDemo } from "@/components/lazy-demo";
import { StyleScope } from "@/components/style-scope";
import { Toc } from "@/components/toc";
import { getComponent, getComponents, getDemoCode } from "@/lib/docs";
import { describeFidelity, getFidelity } from "@/lib/fidelity";
import { styleIds, styles } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[style]/compare/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title: `Compare ${title}` };
}

export default async function ComparePage({ params }: PageProps<"/[style]/compare/[slug]">) {
  const { slug } = await params;
  const [{ title }, demoCode, fidelity] = await Promise.all([
    getComponent(slug),
    getDemoCode(slug),
    Promise.all(styleIds.map((style) => getFidelity(style, slug))),
  ]);

  return (
    <>
      {styleIds.map((style) => (
        <link key={style} rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      ))}
      <main className="content">
        <h1>Compare {title}</h1>
        <p className="subtitle">The same {title} in every style, side by side.</p>
        <div className="page-links">
          <Link className="source" href={`/components/${slug}`}>
            Back to {title}
          </Link>
        </div>
        {styleIds.map((style, index) => {
          const note = fidelity[index];
          return (
            <section key={style} className="compare-section">
              <h2 id={style}>{styles[style].name}</h2>
              {note && (
                <p className="fidelity" data-source={note.source}>
                  {describeFidelity(note)}
                </p>
              )}
              <StyleScope style={style}>
                {demoCode ? <LazyDemo slug={slug} /> : <p className="demo-empty">Not built yet</p>}
              </StyleScope>
            </section>
          );
        })}
      </main>
      <Toc before={styleIds.map((style) => ({ id: style, title: styles[style].name }))} />
    </>
  );
}
