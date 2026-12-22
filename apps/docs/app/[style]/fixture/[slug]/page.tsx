import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Examples } from "@/components/examples";
import { Fixture } from "@/components/fixture";
import { LazyDemo, LazyExample, LazySpecimen } from "@/components/lazy-demo";
import { Preview } from "@/components/preview";
import { StyleScope } from "@/components/style-scope";
import { getExamples, getStyleComponents } from "@/lib/docs";
import { hasComponent } from "@/lib/fidelity";
import { anchor, hasFeature } from "@/lib/manifests";
import type { StyleId } from "@/lib/styles";

export const dynamicParams = false;

export const metadata: Metadata = { title: "Fixture · Replicas", robots: { index: false } };

export async function generateStaticParams({ params }: { params: { style: string } }) {
  return (await getStyleComponents(params.style as StyleId)).map(({ slug }) => ({ slug }));
}

// ?specimen renders one of the style's specimens: the same content its reference shows.
// ?page renders what the component page shows (the demo, then every example) without the docs chrome,
// header actions or code blocks, so replica selectors only ever match the component itself.
export default async function FixturePage({ params, searchParams }: PageProps<"/[style]/fixture/[slug]">) {
  const [{ slug, style }, query] = await Promise.all([params, searchParams]);
  if (!(await hasComponent(style as StyleId, slug))) notFound();
  const { page, specimen, ...rest } = query;
  const props = Object.fromEntries(Object.entries(rest).filter((entry): entry is [string, string] => typeof entry[1] === "string"));

  if (page !== undefined) {
    const statics = (await getExamples(slug))
      .filter(({ feature }) => !feature || hasFeature(style as StyleId, slug, feature))
      .map(({ name, title, code }) => ({ id: anchor(title), title, code, node: <LazyExample slug={slug} name={name} /> }));
    return (
      <main className="fixture" data-page="">
        <div className="example" id="demo">
          <Preview style={style as StyleId}>
            <LazyDemo slug={slug} />
          </Preview>
        </div>
        <Examples slug={slug} statics={statics} code={false} />
      </main>
    );
  }

  return (
    <main className="fixture">
      <StyleScope style={style as StyleId}>
        {typeof specimen === "string" ? <LazySpecimen style={style} name={specimen} /> : <Fixture slug={slug} props={props} />}
      </StyleScope>
    </main>
  );
}
