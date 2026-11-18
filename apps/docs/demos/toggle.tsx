"use client";

import { Toggle } from "@replicas/ui";

export default function ToggleDemo() {
  return (
    <>
      <Toggle defaultPressed>Show hidden files</Toggle>
      <Toggle>Show file extensions</Toggle>
      <Toggle aria-label="Favorite" iconOnly>
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.5z" />
        </svg>
      </Toggle>
      <Toggle disabled>Archived</Toggle>
    </>
  );
}
