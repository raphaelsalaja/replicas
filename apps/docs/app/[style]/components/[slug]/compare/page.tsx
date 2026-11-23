import type { Metadata } from "next";
import { LazyDemo } from "@/components/lazy-demo";
import { ComponentTabs, PageHeader } from "@/components/page-header";
import { Pager } from "@/components/pager";
import { StyleScope } from "@/components/style-scope";
import { getComponent, getComponents, getDemoCode } from "@/lib/docs";
import { describeFidelity, type Fidelity, getFidelity } from "@/lib/fidelity";
import { type StyleId, styleIds, styles } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[style]/components/[slug]/compare">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title: `Compare ${title}` };
}

const sourceLabel: Record<Fidelity["source"], string> = {
  measured: "Measured",
  partial: "Partly Measured",
  derived: "Derived",
  concept: "Concept",
};

export default async function ComparePage({ params }: PageProps<"/[style]/components/[slug]/compare">) {
  const { slug, style: id } = await params;
  const current = id as StyleId;
  const [{ title, subtitle }, demoCode, fidelity] = await Promise.all([
    getComponent(slug),
    getDemoCode(slug),
    Promise.all(styleIds.map((style) => getFidelity(style, slug))),
  ]);

  return (
    <>
      {styleIds.map((style) => (
        <link key={style} rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      ))}
      <main className="content" data-wide>
        <PageHeader title={title} subtitle={subtitle} />
        <ComponentTabs slug={slug} current="compare" />
        <nav className="compare-jump" aria-label="Jump to Style">
          {styleIds.map((style) => (
            <a key={style} href={`#${style}`}>
              {styles[style].name}
            </a>
          ))}
        </nav>
        {styleIds.map((style, index) => {
          const note = fidelity[index];
          return (
            <section key={style} className="compare-section">
              <div className="compare-head">
                <h2 id={style}>{styles[style].name}</h2>
                {note && (
                  <span className="badge" data-source={note.source}>
                    {sourceLabel[note.source]}
                  </span>
                )}
                {style === current ? (
                  <span className="compare-current">Current Style</span>
                ) : (
                  <a className="compare-switch" href={`/${style}/components/${slug}`}>
                    Switch to {styles[style].name}
                  </a>
                )}
              </div>
              {note && <p className="compare-note">{describeFidelity(note)}</p>}
              <StyleScope style={style}>
                {demoCode ? <LazyDemo slug={slug} /> : <p className="demo-empty">Not built yet</p>}
              </StyleScope>
            </section>
          );
        })}
        <Pager href={`/components/${slug}`} compare />
      </main>
    </>
  );
}
