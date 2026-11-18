import type { Metadata } from "next";
import Link from "next/link";
import { ComparePicker } from "@/components/compare-picker";
import { LazyDemo } from "@/components/lazy-demo";
import { PageHeader } from "@/components/page-header";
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
  const [{ title }, components, demoCode, fidelity] = await Promise.all([
    getComponent(slug),
    getComponents(),
    getDemoCode(slug),
    Promise.all(styleIds.map((style) => getFidelity(style, slug))),
  ]);

  return (
    <>
      {styleIds.map((style) => (
        <link key={style} rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      ))}
      <main className="content">
        <PageHeader title={`Compare ${title}`} subtitle={`The same ${title} in every style, side by side.`}>
          <ComparePicker slug={slug} components={components.map(({ slug: value, title: label }) => ({ slug: value, title: label }))} />
          <Link href={`/components/${slug}`}>{title} Docs</Link>
        </PageHeader>
        {styleIds.map((style, index) => {
          const note = fidelity[index];
          return (
            <section key={style} className="compare-section">
              <h2 id={style}>{styles[style].name}</h2>
              {note && <p className="compare-note">{describeFidelity(note)}</p>}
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
