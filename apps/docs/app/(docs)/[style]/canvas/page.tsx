import { notFound } from "next/navigation";
import { PageActions } from "@/components/agent-actions";
import { ButtonSheet } from "@/components/button-sheet";
import { Canvas } from "@/components/canvas";
import { StyleMenu, ThemeSwitch } from "@/components/style-switcher";
import { getComponent } from "@/lib/docs";
import { styleOptions } from "@/lib/fidelity";
import { componentMarkdown } from "@/lib/markdown";
import { siteUrl } from "@/lib/site";
import { isStyleId, styleIds } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

export const metadata = { title: "Canvas" };

const slug = "button";

export default async function CanvasPage({ params }: PageProps<"/[style]/canvas">) {
  const { style } = await params;
  if (!isStyleId(style)) notFound();
  const [{ title }, prompt, options] = await Promise.all([
    getComponent(slug),
    componentMarkdown(style, slug, siteUrl),
    styleOptions(slug),
  ]);

  return (
    <>
      <link rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      <main>
        <Canvas
          slug={slug}
          title={title}
          panel={
            <>
              <div className="control">
                <span className="control-label" aria-hidden>
                  Style
                </span>
                <StyleMenu options={options} className="control-select" />
              </div>
              <div className="control">
                <span className="control-label" aria-hidden>
                  Theme
                </span>
                <ThemeSwitch />
              </div>
              <PageActions
                page={`/components/${slug}`}
                task={`Build a ${title} in this project that looks and behaves like {app}'s.`}
                text={prompt}
                origin={siteUrl}
              />
            </>
          }
        >
          <ButtonSheet />
        </Canvas>
      </main>
    </>
  );
}
