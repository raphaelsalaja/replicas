import type { ReactNode } from "react";
import { getComponents } from "@/lib/docs";
import { getNavigation } from "@/lib/navigation";
import type { StyleId } from "@/lib/styles";
import { Canvas } from "./canvas";
import { Layers } from "./nav-link";
import { Search } from "./search";
import { Pages } from "./style-switcher";

type StyleCanvasProps = { style: StyleId; foundations?: ReactNode; children: ReactNode };

// The whole site is one canvas. Each page under it fills the right sidebar and says which frame to show.
export async function StyleCanvas({ style, foundations: frames, children }: StyleCanvasProps) {
  const [{ foundations, components }, own] = await Promise.all([getNavigation(), getComponents()]);

  return (
    <Canvas
      // The same lists as the sidebar, which makes them one copy in the page.
      search={<Search components={components} foundations={foundations} />}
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
