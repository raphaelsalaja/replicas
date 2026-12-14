import type { Metadata } from "next";
import { Fixture } from "@/components/fixture";
import { StyleScope } from "@/components/style-scope";
import { getComponents } from "@/lib/docs";
import type { StyleId } from "@/lib/styles";

export const dynamicParams = false;

export const metadata: Metadata = { title: "Fixture", robots: { index: false } };

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export default async function FixturePage({ params, searchParams }: PageProps<"/[style]/fixture/[slug]">) {
  const [{ slug, style }, query] = await Promise.all([params, searchParams]);
  const props = Object.fromEntries(Object.entries(query).filter((entry): entry is [string, string] => typeof entry[1] === "string"));

  return (
    <main className="fixture">
      <StyleScope style={style as StyleId}>
        <Fixture slug={slug} props={props} />
      </StyleScope>
    </main>
  );
}
