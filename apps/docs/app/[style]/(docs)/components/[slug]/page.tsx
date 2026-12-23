import type { Metadata } from "next";
import { PageActions } from "@/components/agent-actions";
import { CodeBlock } from "@/components/code-block";
import { Demo } from "@/components/demo";
import { Examples } from "@/components/examples";
import { LazyDemo, LazyExample } from "@/components/lazy-demo";
import { PageHeader } from "@/components/page-header";
import { Pager } from "@/components/pager";
import { Toc } from "@/components/toc";
import { componentGroupOf } from "@/lib/component-groups";
import { getComponent, getComponents, getDemoCode, getExamples } from "@/lib/docs";
import { describeFidelity, getFidelity, stylesWith } from "@/lib/fidelity";
import { anchor, hasFeature } from "@/lib/manifests";
import { componentMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { type StyleId, styles } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[style]/components/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title };
}

export default async function ComponentPage({ params }: PageProps<"/[style]/components/[slug]">) {
  const { slug, style: id } = await params;
  const style = id as StyleId;
  const [{ title, subtitle, docs }, demoCode, examples, prompt, fidelity, having] = await Promise.all([
    getComponent(slug),
    getDemoCode(slug),
    getExamples(slug),
    componentMarkdown(style, slug, siteUrl),
    getFidelity(style, slug),
    stylesWith(slug),
  ]);
  const { name } = styles[style];

  if (!fidelity)
    return (
      <>
        <main className="content">
          <PageHeader
            title={title}
            subtitle={subtitle}
            note={`${name} has no ${title}. Pick a style that has one: ${having.map((id) => styles[id].name).join(", ")}.`}
            crumbs={["Components", componentGroupOf(slug)]}
          />
        </main>
        <Toc before={[]} others={having} />
      </>
    );

  const statics = examples
    .filter(({ feature }) => !feature || hasFeature(style, slug, feature))
    .map(({ name: example, title: heading, code }) => ({
      id: anchor(heading),
      title: heading,
      code,
      node: <LazyExample slug={slug} name={example} />,
    }));

  return (
    <>
      <main className="content">
        <PageHeader
          title={title}
          subtitle={subtitle}
          note={describeFidelity(fidelity)}
          crumbs={["Components", componentGroupOf(slug)]}
        >
          <PageActions
            page={`/components/${slug}`}
            task={`Build a ${title} in this project that looks and behaves like {app}'s.`}
            text={prompt}
            origin={siteUrl}
            copyLabel="Copy Prompt"
            links={docs ? [{ href: docs, label: "ui-sdk Docs" }] : []}
          />
        </PageHeader>

        <Demo style={style} code={demoCode}>{demoCode ? <LazyDemo slug={slug} /> : undefined}</Demo>

        <Examples slug={slug} statics={statics} />

        <h2 id="prompt">Prompt</h2>
        <p>
          Copy Prompt hands your agent everything it needs to build the {title} in the {name} style: the measured
          tokens, the CSS and the structure.
        </p>
        <CodeBlock
          code={prompt}
          className="prompt-block"
          title={`${title} in ${name}`}
          copyLabel="Copy prompt"
          foldLabels={["Expand prompt", "Collapse prompt"]}
          plain
          fold
        />

        <Pager style={style} href={`/components/${slug}`} />
      </main>
      <Toc
        slug={slug}
        examples={statics.map(({ id: entry, title: heading }) => ({ id: entry, title: heading }))}
        before={[]}
        after={[{ id: "prompt", title: "Prompt" }]}
        others={having}
      />
    </>
  );
}
