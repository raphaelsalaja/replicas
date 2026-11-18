import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { StylePreview } from "@/components/style-preview";
import { StyleScope } from "@/components/style-scope";
import { countMeasured } from "@/lib/fidelity";
import { type StyleId, styleIds, styles } from "@/lib/styles";

export const metadata = { title: { absolute: "Replicas" } };

export default async function Home({ params }: PageProps<"/[style]">) {
  const current = (await params).style as StyleId;
  const counts = await Promise.all(styleIds.map(countMeasured));

  return (
    <>
      {styleIds.map((style) => (
        <link key={style} rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      ))}
      <main className="content home">
        <PageHeader
          title="Replicas"
          subtitle="Interface styles rebuilt from real apps, written for agents. Pick one to browse its components."
        >
          <Link href="/overview/quick-start">Quick Start</Link>
          <Link href="/compare/button">Compare Styles</Link>
        </PageHeader>
        <div className="style-cards">
          {styleIds.map((style, index) => {
            const { name, url } = styles[style];
            const { measured, total } = counts[index];
            return (
              <article key={style} className="style-card">
                <StyleScope style={style}>
                  <StylePreview />
                </StyleScope>
                <div className="style-card-meta">
                  <h2>
                    <a href={`/${style}/components/button`}>{name}</a>
                  </h2>
                  {style === current && <span className="style-card-current">Current</span>}
                  <p>
                    {url.replace(/^https:\/\/(www\.)?/, "")} · {measured} of {total} components measured
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </>
  );
}
