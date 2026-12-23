import { PageHeader } from "@/components/page-header";
import { Preview } from "@/components/preview";
import { StyleIcon } from "@/components/style-icon";
import { StylePreview } from "@/components/style-preview";
import { StyleSheets } from "@/components/style-sheets";
import { ViewSwitch } from "@/components/view-switch";
import { countMeasured, hasComponent } from "@/lib/fidelity";
import { defaultStyle, styleHost, styleIds, styles } from "@/lib/styles";

export const metadata = { title: "Apps" };

// Shows every app, so only the default style's copy is built. The proxy sends everyone there.
export const generateStaticParams = () => [{ style: defaultStyle }];

export default async function Apps() {
  const apps = await Promise.all(
    styleIds.map(async (id) => {
      const [{ measured, total }, badge, toggle] = await Promise.all([
        countMeasured(id),
        hasComponent(id, "badge"),
        hasComponent(id, "switch"),
      ]);
      return { id, measured, total, badge, toggle };
    }),
  );

  return (
    <>
      <StyleSheets />
      <main className="content" data-wide>
        <PageHeader title="Apps" subtitle="Interface styles rebuilt from real apps, written for agents.">
          <ViewSwitch view="app" />
        </PageHeader>
        <div className="wall">
          {apps.map(({ id, measured, total, badge, toggle }) => (
            <article key={id} className="wall-tile">
              <Preview style={id}>
                <StylePreview badge={badge} toggle={toggle} />
              </Preview>
              <h2>
                <a href={`/${id}/components/button`}>
                  <StyleIcon id={id} />
                  {styles[id].name}
                  <span className="wall-host">{styleHost(id)}</span>
                </a>
              </h2>
              <p className="wall-count">
                {measured} of {total} components fully measured
              </p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
