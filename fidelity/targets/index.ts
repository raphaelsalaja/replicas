import { readdirSync } from "node:fs";
import type { StyleTargets } from "../lib/types.ts";

const files = readdirSync(import.meta.dirname).filter((file) => file.endsWith(".ts") && file !== "index.ts");

export const styles: StyleTargets[] = await Promise.all(
  files.sort().map(async (file) => (await import(`./${file}`)).default as StyleTargets),
);

export const selected = () => {
  const only = process.env.FIDELITY_STYLE?.split(",").filter(Boolean);
  return only?.length ? styles.filter(({ style }) => only.includes(style)) : styles;
};
