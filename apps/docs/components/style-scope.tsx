"use client";

import { PortalContainer } from "@replicas/ui";
import { type ReactNode, useRef } from "react";
import type { StyleId } from "@/lib/styles";

export function StyleScope({ style, children }: { style: StyleId; children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  return (
    <div className="style-scope" data-style={style}>
      <div className="demo-stage">
        <PortalContainer container={container}>{children}</PortalContainer>
      </div>
      <div ref={container} className="style-scope-portal" />
    </div>
  );
}
