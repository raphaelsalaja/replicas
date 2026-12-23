import { PageActions } from "@/components/agent-actions";
import { PanelHead } from "@/components/panel-head";
import { countMeasured } from "@/lib/fidelity";
import { skillMarkdown, skillName } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";

export const metadata = { title: { absolute: "Replicas" } };

export default async function Overview({ params }: PageProps<"/[style]">) {
  const style = (await params).style as StyleId;
  const { name, url } = styles[style];
  const [{ measured, total }, skill] = await Promise.all([countMeasured(style), skillMarkdown(style, siteUrl)]);
  const source = `/skills/${style}/SKILL.md`;
  const folder = `.cursor/skills/${skillName(style)}`;

  return (
    <PanelHead
      title={name}
      aside={<a href={url}>{url.replace(/^https:\/\/(www\.)?/, "")}</a>}
      note={`${total} components rebuilt from the real app, ${measured} of them fully measured.`}
    >
      <PageActions
        page="/"
        source={source}
        task="Use {app}'s style in this project."
        text={skill}
        origin={siteUrl}
        install={`mkdir -p ${folder} && curl -fsSL ${siteUrl}${source} -o ${folder}/SKILL.md`}
        links={[{ href: "/llms.txt", label: "llms.txt" }]}
      />
    </PanelHead>
  );
}
