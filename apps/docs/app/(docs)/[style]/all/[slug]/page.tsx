import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/panel";
import { PanelSection } from "@/components/panel-section";
import { StyleIcon } from "@/components/style-switcher";
import { getComponent, getComponents } from "@/lib/docs";
import { conceptsOf, stylesWith } from "@/lib/fidelity";
import { defaultStyle, styleIds, styles } from "@/lib/styles";

export const dynamicParams = false;

// These are the same in every style, so they are only built for the one the proxy sends them to.
export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ style: defaultStyle, slug }));
}

export async function generateMetadata({ params }: PageProps<"/[style]/all/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title: `${title} in Every App` };
}

export default async function AllApps({ params }: PageProps<"/[style]/all/[slug]">) {
  const { slug } = await params;
  const [{ title, subtitle }, apps, concepts] = await Promise.all([getComponent(slug), stylesWith(slug), conceptsOf(slug)]);
  const lacking = styleIds.filter((id) => !apps.includes(id));

  return (
    <Panel title={title} icon={false} note={subtitle}>
      <PanelSection title={`${apps.length} Apps`}>
        <ul className="app-links">
          {apps.map((id) => (
            <li key={id}>
              <Link href={`/all/${slug}/${id}`} prefetch={false}>
                <StyleIcon id={id} />
                {styles[id].name}
                {concepts.includes(id) && <span className="concept-tag">Concept</span>}
              </Link>
            </li>
          ))}
        </ul>
      </PanelSection>
      {lacking.length > 0 && (
        <PanelSection title={`Not In ${lacking.length} ${lacking.length === 1 ? "App" : "Apps"}`}>
          <p>{lacking.map((id) => styles[id].name).join(", ")}</p>
        </PanelSection>
      )}
    </Panel>
  );
}
