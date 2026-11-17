"use client";

import { demos } from "@/demos";

export function Demo({ slug }: { slug: string }) {
  const Component = demos[slug];

  return (
    <div className="demo" id="demo">
      <div className="demo-stage">{Component ? <Component /> : <p className="demo-empty">Not built yet</p>}</div>
    </div>
  );
}
