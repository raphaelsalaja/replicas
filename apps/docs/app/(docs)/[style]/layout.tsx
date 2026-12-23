import { notFound } from "next/navigation";
import { Canvas } from "@/components/canvas";
import { CanvasBar } from "@/components/canvas-bar";
import { ComponentFrame } from "@/components/component-frame";
import { FoundationFrame } from "@/components/foundations";
import { NavSection } from "@/components/nav-link";
import { StyleGrid, ThemeSwitch } from "@/components/style-switcher";
import { getBrands } from "@/lib/brand";
import { getExamples, getStyleComponents } from "@/lib/docs";
import { getFoundation } from "@/lib/foundations";
import { hasFeature } from "@/lib/manifests";
import { getNavigation, type NavItem } from "@/lib/navigation";
import { isStyleId, styleIds, styles } from "@/lib/styles";

export const dynamicParams = false;

export const generateStaticParams = () => styleIds.map((style) => ({ style }));

const toSearch = ({ href, label, styles }: NavItem) => ({ value: href, label, styles });

// The whole site is one canvas. Each page under it fills the top of the right sidebar and says which frame to show.
export default async function StyleLayout({ children, params }: LayoutProps<"/[style]">) {
  const { style } = await params;
  if (!isStyleId(style)) notFound();

  const [{ foundations, components }, own, foundation, brands] = await Promise.all([
    getNavigation(),
    getStyleComponents(style),
    getFoundation(style),
    getBrands(),
  ]);
  const examples = await Promise.all(own.map(({ slug }) => getExamples(slug)));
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
        bar={<CanvasBar search={search} />}
        nav={
          <>
            <NavSection title="Components" items={components} />
            <NavSection title="Foundations" items={foundations} />
          </>
        }
        panel={
          <>
            {children}
            <StyleGrid components={components} />
            <div className="control">
              <span className="control-label" aria-hidden>
                Theme
              </span>
              <ThemeSwitch />
            </div>
          </>
        }
        components={own.map(({ slug, title }, index) => (
          <ComponentFrame
            key={slug}
            slug={slug}
            title={title}
            examples={examples[index].filter(({ feature }) => !feature || hasFeature(style, slug, feature))}
          />
        ))}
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
