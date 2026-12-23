import type { Metadata } from "next";
import { Wall } from "@/components/wall";
import { getComponent, getComponents } from "@/lib/docs";
import { defaultStyle } from "@/lib/styles";

export const dynamicParams = false;

// The same whichever style is selected, so the proxy sends every visitor to the default style's copy.
export const generateStaticParams = async () =>
  (await getComponents()).map(({ slug }) => ({ style: defaultStyle, slug }));

export async function generateMetadata({ params }: PageProps<"/[style]/all/[slug]">): Promise<Metadata> {
  const { title } = await getComponent((await params).slug);
  return { title: `${title} in every app` };
}

export default async function AllPage({ params }: PageProps<"/[style]/all/[slug]">) {
  return <Wall slug={(await params).slug} />;
}
