"use client";

import { type ReactNode, useMemo } from "react";
import { type StyleId, styles } from "@/lib/styles";
import { drawSheet } from "@/sheets";
import { CanvasFrame } from "./canvas";
import { FrameContext } from "./frame-context";
import { useDev } from "./inspector";
import { LazyDemo } from "./lazy-demo";
import { useDocsPath } from "./nav-link";
import { Preview } from "./preview";
import { Scene } from "./scene";
import { useStyle } from "./style-provider";
import { StyleIcon } from "./style-switcher";

type BodyProps = { item: string; style: StyleId; compact?: boolean; children: ReactNode };

function Body({ item, style, compact, children }: BodyProps) {
  const { dev } = useDev();
  const current = useDocsPath() === item;

  return (
    <Preview style={style}>
      <div className="frame-body" data-body="" inert={dev}>
        <FrameContext value={useMemo(() => ({ item, style, compact, current }), [item, style, compact, current])}>{children}</FrameContext>
      </div>
    </Preview>
  );
}

export type ComponentFrameProps = { slug: string; title: string; subtitle: string };

// Laid out like a component page in a Figma kit: every state in dashed grids, then the component working in both themes.
export function ComponentFrame({ slug, title, subtitle }: ComponentFrameProps) {
  const { style } = useStyle();
  const item = `/components/${slug}`;

  return (
    <CanvasFrame href={item} title={title}>
      <Body item={item} style={style}>
        <header className="frame-head">
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </header>
        <div className="frame-grids">{drawSheet(style, slug)}</div>
        <div className="frame-demo">
          {["light", "dark"].map((theme) => (
            <div key={theme} className="frame-half" data-style={style} data-theme={theme}>
              <Scene slug={slug}>
                <LazyDemo slug={slug} />
              </Scene>
            </div>
          ))}
        </div>
      </Body>
    </CanvasFrame>
  );
}

// One component as every app draws it. Their states are left to the app's own page, so they can all be seen at once.
export function ComparedFrames({ slug, apps }: { slug: string; apps: StyleId[] }) {
  return (
    <>
      {apps.map((style) => (
        <link key={style} rel="stylesheet" href={`/styles/${style}.css`} precedence="style" />
      ))}
      {apps.map((style) => {
        const item = `/all/${slug}/${style}`;
        return (
          <CanvasFrame key={style} href={item} title={styles[style].name} icon={<StyleIcon id={style} />}>
            <Body item={item} style={style} compact>
              <div className="frame-grids">{drawSheet(style, slug)}</div>
            </Body>
          </CanvasFrame>
        );
      })}
    </>
  );
}
