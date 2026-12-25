import type { Metadata } from "next";
import Link from "next/link";
import { ComponentDetails } from "@/components/component-details";
import { getComponent, getComponents } from "@/lib/docs";
import { defaultStyle, type StyleId, styleIds, styles } from "@/lib/styles";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getComponents()).flatMap(({ slug }) => styleIds.map((app) => ({ style: defaultStyle, slug, app })));
}

export async function generateMetadata({ params }: PageProps<"/[style]/all/[slug]/[app]">): Promise<Metadata> {
  const { slug, app } = await params;
  const { title } = await getComponent(slug);
  return { title: `${styles[app as StyleId].name} ${title}` };
}

export default async function ComparedApp({ params }: PageProps<"/[style]/all/[slug]/[app]">) {
  const { slug, app } = await params;
  return <ComponentDetails style={app as StyleId} slug={slug} aside={<Link href={`/all/${slug}`}>View All</Link>} />;
}
