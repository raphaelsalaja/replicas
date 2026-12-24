import type { ReactNode } from "react";
import { getTokensUsed } from "@/lib/details";
import { getComponent } from "@/lib/docs";
import { getFidelity } from "@/lib/fidelity";
import { axes, manifests } from "@/lib/manifests";
import { componentMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";
import { titleCase } from "@/lib/title-case";
import { Panel } from "./panel";
import { PanelRows, PanelSection } from "./panel-section";
import { PanelTokens } from "./panel-tokens";

type ComponentDetailsProps = { style: StyleId; slug: string; aside: ReactNode };

// What the right sidebar says about one style's component.
export async function ComponentDetails({ style, slug, aside }: ComponentDetailsProps) {
  const [{ title, docs }, prompt, fidelity, tokens] = await Promise.all([
    getComponent(slug),
    componentMarkdown(style, slug, siteUrl),
    getFidelity(style, slug),
    getTokensUsed(style, slug),
  ]);

  if (!fidelity)
    return <Panel style={style} title={title} aside={aside} note={`${styles[style].name} has no ${title}. Pick a style that has one.`} />;

  const concept = fidelity.source === "concept";
  const list = (values: string[]) => values.map((value) => titleCase(value.replace(/([a-z])([A-Z])/g, "$1-$2"))).join(", ");
  const features = manifests[style][slug]?.features ?? [];
  const properties = [
    ...axes(style, slug).map(({ prop, values }) => ({ label: titleCase(prop), value: list(values) })),
    ...(features.length ? [{ label: "Options", value: list(features) }] : []),
  ];

  return (
    <Panel
      style={style}
      title={title}
      aside={aside}
      concept={concept}
      actions={{
        page: `/components/${slug}`,
        source: `/components/${slug}.md?style=${style}`,
        task: concept ? `Build a ${title} in this project in {app}'s style.` : `Build a ${title} in this project that looks and behaves like {app}'s.`,
        text: prompt,
        origin: siteUrl,
        links: docs ? [{ href: docs, label: "ui-sdk Docs" }] : [],
      }}
    >
      {properties.length > 0 && (
        <PanelSection title="Properties">
          <PanelRows rows={properties} />
        </PanelSection>
      )}
      {tokens.map((section) => (
        <PanelTokens key={section.title} {...section} />
      ))}
    </Panel>
  );
}
