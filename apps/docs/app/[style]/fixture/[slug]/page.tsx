import type { Metadata } from "next";
import { Examples } from "@/components/examples";
import { Fixture } from "@/components/fixture";
import { LazyDemo, LazySpecimen } from "@/components/lazy-demo";
import { Preview } from "@/components/preview";
import { StyleScope } from "@/components/style-scope";
import { getComponents } from "@/lib/docs";
import type { StyleId } from "@/lib/styles";

export const dynamicParams = false;

export const metadata: Metadata = { title: "Fixture · Replicas", robots: { index: false } };

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

// ?specimen renders one of the style's specimens: the same content its reference shows.
// ?page renders the demo, then a sample of each variant and size, without the docs chrome, so replica selectors only
// ever match the component itself.
export default async function FixturePage({ params, searchParams }: PageProps<"/[style]/fixture/[slug]">) {
  const [{ slug, style }, query] = await Promise.all([params, searchParams]);
  const { page, specimen, ...rest } = query;
  const props = Object.fromEntries(Object.entries(rest).filter((entry): entry is [string, string] => typeof entry[1] === "string"));

  if (page !== undefined) {
    return (
      <main className="fixture" data-page="">
        <div className="example" id="demo">
          <Preview style={style as StyleId}>
            <LazyDemo slug={slug} />
          </Preview>
        </div>
        <Examples slug={slug} />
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
