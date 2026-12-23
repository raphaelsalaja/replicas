import Link from "next/link";
import { PageActions, SkillInstall } from "@/components/agent-actions";
import { AppStrip } from "@/components/app-strip";
import { PageHeader } from "@/components/page-header";
import { Pager } from "@/components/pager";
import { Toc } from "@/components/toc";
import { quickStartMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";

export const metadata = { title: "Quick Start" };

export default async function QuickStart({ params }: PageProps<"/[style]/overview/quick-start">) {
  const style = (await params).style as StyleId;

  return (
    <>
      <main className="content">
        <PageHeader
          title="Quick Start"
          subtitle="Interface styles rebuilt from real apps, written for agents."
        >
          <PageActions
            page="/overview/quick-start"
            task="Read Replicas and pick a style for this project."
            text={await quickStartMarkdown(siteUrl)}
            origin={siteUrl}
          />
        </PageHeader>
        <AppStrip />

        <div className="steps">
          <h2 id="how-it-works">How It Works</h2>
          <p>
            Each style is measured from the running app: tokens, type, radius, shadows and the CSS of every component.
            There's nothing to install. Pick an app above, then hand your agent the parts it needs.
          </p>
          <ul>
            {Object.entries(styles).map(([id, { name, url }]) => (
              <li key={id}>
                {name}, from <a href={url}>{url.replace(/^https:\/\//, "")}</a>
              </li>
            ))}
          </ul>

          <h2 id="prompts">Prompts</h2>
          <p>
            Every component page has a prompt with that component's tokens, CSS and structure in the chosen style. Copy
            it, or open it straight in Cursor. Start with <Link href="/components/button">Button</Link>.
          </p>

          <h2 id="skills">Skills</h2>
          <SkillInstall origin={siteUrl} />

          <h2 id="markdown">Markdown</h2>
          <p>
            Every page is also Markdown at the same path with <code>.md</code>, plus a <code>style</code> parameter,
            such as <a href="/components/menu.md?style=linear">/components/menu.md?style=linear</a>. Point your agent at{" "}
            <a href="/llms.txt">/llms.txt</a> for the full index.
          </p>
        </div>

        <Pager style={style} href="/overview/quick-start" />
      </main>
      <Toc
        entries={[
          { id: "how-it-works", title: "How It Works" },
          { id: "prompts", title: "Prompts" },
          { id: "skills", title: "Skills" },
          { id: "markdown", title: "Markdown" },
        ]}
      />
    </>
  );
}
