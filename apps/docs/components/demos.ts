import type { ComponentType } from "react";

// The canvas draws every demo at once, so they load as one file and not as one each. These are whole modules because
// `import: "default"` comes out undefined in a production build: Turbopack renames the export but not what reads it.
export const demos = import.meta.glob<{ default: ComponentType }>("../demos/*.tsx", { eager: true });
