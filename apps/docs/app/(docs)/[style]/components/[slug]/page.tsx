import type { Metadata } from "next";
import Link from "next/link";
import { ComponentDetails } from "@/components/component-details";
import { getComponent, getComponents } from "@/lib/docs";
import { type StyleId, styles } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getComponents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[style]/components/[slug]">): Promise<Metadata> {
  const { slug, style } = await params;
  const { title } = await getComponent(slug);
  return { title: `${styles[style as StyleId].name} ${title}` };
}

export default async function ComponentPage({ params }: PageProps<"/[style]/components/[slug]">) {
  const { slug, style } = await params;

  return (
    <ComponentDetails
      style={style as StyleId}
      slug={slug}
      aside={
        <>
          <Link href={`/all/${slug}`}>Compare</Link>
          <Link className="narrow-only" href="/" prefetch={false}>
            View All
          </Link>
        </>
      }
    />
  );
}
