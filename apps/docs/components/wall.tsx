import { getComponent } from "@/lib/docs";
import { stylesWith } from "@/lib/fidelity";
import { styleHost, styles } from "@/lib/styles";
import { LazyDemo } from "./lazy-demo";
import { PageHeader } from "./page-header";
import { Preview } from "./preview";
import { StyleIcon } from "./style-icon";
import { StyleSheets } from "./style-sheets";
import { ViewSwitch } from "./view-switch";

// Too wide for a third of the page.
const roomy = new Set(["toolbar"]);

/** One component in every app that has it, live, side by side. */
export async function Wall({ slug }: { slug: string }) {
  const [{ title, subtitle }, ids] = await Promise.all([getComponent(slug), stylesWith(slug)]);

  return (
    <>
      <StyleSheets />
      <main className="content" data-wide>
        <PageHeader title={title} subtitle={subtitle}>
          <ViewSwitch view="component" />
        </PageHeader>
        <div className="wall" data-roomy={roomy.has(slug) || undefined}>
          {ids.map((id) => (
            <article key={id} className="wall-tile">
              <Preview style={id}>
                <LazyDemo slug={slug} />
              </Preview>
              <h2>
                <a href={`/${id}/components/${slug}`}>
                  <StyleIcon id={id} />
                  {styles[id].name}
                  <span className="wall-host">{styleHost(id)}</span>
                </a>
              </h2>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
