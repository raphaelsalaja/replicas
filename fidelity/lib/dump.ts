import { readFileSync } from "node:fs";
import type { Fingerprint, Theme } from "./types.ts";

export type Entry = {
  slug: string;
  state: string;
  theme: Theme;
  source: string;
  capturedAt: string;
  parts: Record<string, Fingerprint | null>;
};

export function readDump(file: string): Entry[] {
  const json = JSON.parse(readFileSync(file, "utf8"));
  const value = json?.result?.value ?? json;
  return typeof value === "string" ? JSON.parse(value) : value;
}
