import Link from "next/link";
import type { CSSProperties } from "react";
import { PageHeader } from "@/components/page-header";
import { Preview } from "@/components/preview";
import { StylePreview } from "@/components/style-preview";
import { countMeasured, hasComponent } from "@/lib/fidelity";
import { type StyleId, styledPath, styleIds, styles } from "@/lib/styles";

export const metadata = { title: { absolute: "Replicas" } };

export default async function Home({ params }: PageProps<"/[style]">) {
  const current = (await params).style as StyleId;
  const [counts, badges, switches] = await Promise.all([
    Promise.all(styleIds.map(countMeasured)),
    Promise.all(styleIds.map((id) => hasComponent(id, "badge"))),
    Promise.all(styleIds.map((id) => hasComponent(id, "switch"))),
  ]);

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
          <Link className="docs-button" href={styledPath(current, "/overview/quick-start")}>
            Quick Start
          </Link>
        </PageHeader>
        <div className="style-cards">
          {styleIds.map((style, index) => {
            const { name, url } = styles[style];
            const { measured, total } = counts[index];
            return (
              <article key={style} className="style-card" data-current={style === current || undefined}>
                <Preview style={style}>
                  <StylePreview badge={badges[index]} toggle={switches[index]} />
                </Preview>
                <div className="style-card-meta">
                  <h2>
                    <Link href={styledPath(style, "/components/button")} prefetch={false}>
                      {name}
                    </Link>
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
