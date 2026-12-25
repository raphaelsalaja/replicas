import type { ReactNode } from "react";
import { getComponents } from "@/lib/docs";
import { getNavigation, type NavItem } from "@/lib/navigation";
import { type StyleId, styles } from "@/lib/styles";
import { Canvas } from "./canvas";
import { Layers } from "./nav-link";
import { Pages } from "./style-switcher";

const toSearch = ({ href, label }: NavItem) => ({ value: href, label });

type StyleCanvasProps = { style: StyleId; foundations?: ReactNode; children: ReactNode };

// The whole site is one canvas. Each page under it fills the right sidebar and says which frame to show.
export async function StyleCanvas({ style, foundations: frames, children }: StyleCanvasProps) {
  const [{ foundations, components }, own] = await Promise.all([getNavigation(), getComponents()]);

  const search = [
    { value: "Components", items: components.map(toSearch) },
    { value: "Foundations", items: foundations.map(toSearch) },
    {
      value: "Styles",
      items: Object.entries(styles).map(([id, { name }]) => ({ value: id, label: `Switch to ${name}`, style: true })),
    },
  ];

  return (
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
      // The comparison draws one component in every app instead, so its pages don't carry this list either.
      components={
        frames
          ? own.map(({ slug, title, subtitle }) => ({
              slug,
              title,
              subtitle,
              concept: components.find(({ href }) => href === `/components/${slug}`)?.concepts?.includes(style),
            }))
          : []
      }
      foundations={frames}
    />
  );
}
