import { Panel } from "@/components/panel";
import { PanelRows, PanelSection } from "@/components/panel-section";
import { PanelTokens } from "@/components/panel-tokens";
import { countSources } from "@/lib/fidelity";
import { getFoundation, getTokens } from "@/lib/foundations";
import { skillMarkdown, skillName } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";

export const metadata = { title: { absolute: "Replicas" } };

export default async function Overview({ params }: PageProps<"/[style]">) {
  const style = (await params).style as StyleId;
  const { name, url } = styles[style];
  const [{ measured, concepts, total }, skill, { brand, typography }, { resolved }] = await Promise.all([
    countSources(style),
    skillMarkdown(style, siteUrl),
    getFoundation(style),
    getTokens(style),
  ]);
  const sections = [
    { title: "Colors", tokens: brand.map(resolved), swatches: true },
    { title: "Typography", tokens: typography.families.map(resolved) },
  ].filter(({ tokens }) => tokens.length > 0);
  const source = `/skills/${style}/SKILL.md`;
  const folder = `.cursor/skills/${skillName(style)}`;

  return (
    <Panel
      title={name}
      actions={{
        page: "/",
        source,
        task: "Use {app}'s style in this project.",
        text: skill,
        origin: siteUrl,
        install: `mkdir -p ${folder} && curl -fsSL ${siteUrl}${source} -o ${folder}/SKILL.md`,
        links: [{ href: "/llms.txt", label: "llms.txt" }],
      }}
    >
      <PanelSection title="Page">
        <PanelRows
          rows={[
            { label: "Source", value: <a href={url}>{url.replace(/^https:\/\/(www\.)?/, "")}</a> },
            { label: "Components", value: total },
            { label: "Fully Measured", value: measured },
            { label: "Concepts", value: concepts },
          ]}
        />
      </PanelSection>
      {sections.map((section) => (
        <PanelTokens key={section.title} {...section} />
      ))}
    </Panel>
  );
}
