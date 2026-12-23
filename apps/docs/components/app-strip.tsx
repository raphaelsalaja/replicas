"use client";

import { useEffect, useRef } from "react";
import { type StyleId, styleIds, styles } from "@/lib/styles";
import { useDocsPath } from "./nav-link";
import { StyleIcon } from "./style-icon";
import { useStyle } from "./style-provider";

/** The same page in each app. `all` links to the page that shows them together. */
export function AppStrip({ ids = styleIds, all }: { ids?: StyleId[]; all?: string }) {
  const { style } = useStyle();
  const path = useDocsPath();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const strip = ref.current;
    const current = strip?.querySelector<HTMLElement>("[aria-current]");
    if (strip && current) strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
  }, []);

  return (
    <nav ref={ref} className="app-strip" aria-label="Apps">
      {all && (
        <a className="app-link" href={all}>
          All {ids.length}
        </a>
      )}
      {ids.map((id) => (
        <a
          key={id}
          href={`/${id}${path}`}
          className="app-link"
          title={styles[id].name}
          aria-label={styles[id].name}
          aria-current={id === style ? "true" : undefined}
        >
          <StyleIcon id={id} />
          {id === style && styles[id].name}
        </a>
      ))}
    </nav>
  );
}
