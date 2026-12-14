import Link from "next/link";
import type { CSSProperties } from "react";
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
      <main className="content home" data-wide>
        <PageHeader
          crumbs={["Overview"]}
          title="Replicas"
          subtitle="Interface styles rebuilt from real apps, written for agents. Pick one to browse its components."
        >
          <Link className="ui-button docs-button" data-variant="secondary" data-size="medium" href="/overview/quick-start">
            Quick Start
          </Link>
        </PageHeader>
        <div className="style-cards">
          {styleIds.map((style, index) => {
            const { name, url } = styles[style];
            const { measured, total } = counts[index];
            return (
              <article key={style} className="style-card" data-current={style === current || undefined}>
                <StyleScope style={style}>
                  <StylePreview />
                </StyleScope>
                <div className="style-card-meta">
                  <h2>
                    <a href={`/${style}/components/button`}>{name}</a>
                  </h2>
                  {style === current && <span className="badge">Current</span>}
                  <p className="style-card-host">{url.replace(/^https:\/\/(www\.)?/, "")}</p>
                  <p className="style-card-count">
                    <span
                      className="measure"
                      style={{ "--value": total ? measured / total : 0 } as CSSProperties}
                      aria-hidden
                    />
                    {measured} of {total} measured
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
