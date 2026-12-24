import { notFound } from "next/navigation";
import { Canvas } from "@/components/canvas";
import { FoundationFrame } from "@/components/foundations";
import { Layers } from "@/components/nav-link";
import { Pages } from "@/components/style-switcher";
import { getBrands } from "@/lib/brand";
import { getStyleComponents } from "@/lib/docs";
import { getFoundation } from "@/lib/foundations";
import { getNavigation, type NavItem } from "@/lib/navigation";
import { isStyleId, styleIds, styles } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

const toSearch = ({ href, label, styles }: NavItem) => ({ value: href, label, styles });

// The whole site is one canvas. Each page under it fills the right sidebar and says which frame to show.
export default async function StyleLayout({ children, params }: LayoutProps<"/[style]">) {
  const { style } = await params;
  if (!isStyleId(style)) notFound();

  const [{ foundations, components }, own, foundation, brands] = await Promise.all([
    getNavigation(),
    getStyleComponents(style),
    getFoundation(style),
    getBrands(),
  ]);
  const { brand, colors, typography, radius, shadows, motion } = foundation;

  const search = [
    { value: "Components", items: components.map(toSearch) },
    { value: "Foundations", items: foundations.map(toSearch) },
    {
      value: "Styles",
      items: Object.entries(styles).map(([id, { name }]) => ({ value: id, label: `Switch to ${name}`, style: true })),
    },
  ];

  return (
    <>
      <link rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      <Canvas
        search={search}
        nav={
          <>
            <Pages components={components} />
            <Layers components={components} foundations={foundations} />
          </>
        }
        panel={children}
        catalog={components}
        components={own.map(({ slug, title, subtitle }) => ({
          slug,
          title,
          subtitle,
          concept: components.find(({ href }) => href === `/components/${slug}`)?.concepts?.includes(style),
        }))}
        foundations={
          <>
            <FoundationFrame slug="brand" data={{ brand, families: typography.families, identity: brands[style] }} />
            <FoundationFrame slug="colors" data={{ colors }} />
            <FoundationFrame slug="motion" data={{ motion }} />
            <FoundationFrame slug="radius" data={{ radius }} />
            <FoundationFrame slug="shadows" data={{ shadows }} />
            <FoundationFrame slug="typography" data={{ typography }} />
          </>
        }
      />
    </>
  );
}
