import { existsSync } from "node:fs";
import path from "node:path";
import type { StyleTargets } from "./types.ts";

const dir = path.join(import.meta.dirname, "../targets");

export const loadStyle = async (style = ""): Promise<StyleTargets | undefined> => {
  if (!/^[a-z0-9-]+$/.test(style) || style === "index") return undefined;
  const file = path.join(dir, `${style}.ts`);
  return existsSync(file) ? ((await import(file)).default as StyleTargets) : undefined;
};
