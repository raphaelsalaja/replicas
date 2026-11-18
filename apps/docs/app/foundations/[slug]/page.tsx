import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FoundationView } from "@/components/foundations";
import { foundationPages, isFoundationSlug } from "@/lib/foundation-pages";
import { getBrands } from "@/lib/brand";
import { getFoundations } from "@/lib/foundations";
import type { StyleId } from "@/lib/styles";

export const generateStaticParams = () => Object.keys(foundationPages).map((slug) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/foundations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: isFoundationSlug(slug) ? foundationPages[slug].title : undefined };
}

export default async function FoundationPage({ params }: PageProps<"/foundations/[slug]">) {
  const { slug } = await params;
  if (!isFoundationSlug(slug)) notFound();
  const [all, brands] = await Promise.all([getFoundations(), slug === "brand" ? getBrands() : undefined]);
  const data = Object.fromEntries(
    Object.entries(all).map(([style, foundation]) => [
      style,
      slug === "brand"
        ? { brand: foundation.brand, families: foundation.typography.families, identity: brands?.[style as StyleId] }
        : { [slug]: foundation[slug] },
    ]),
  );
  return <FoundationView slug={slug} data={data} />;
}
