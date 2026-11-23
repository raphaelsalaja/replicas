import { readFile } from "node:fs/promises";
import path from "node:path";
import type { StyleId } from "./styles";

export type Fidelity = { source: "measured" | "partial" | "derived" | "concept"; from: string; note?: string };

const lead = {
  measured: "Measured from",
  partial: "Partly measured from",
  derived: "Derived from",
  concept: "Concept, not a real feature. Designed from",
};

async function read(style: StyleId): Promise<Record<string, Fidelity>> {
  const file = path.join(process.cwd(), "..", "..", "packages", style, "fidelity.json");
  const json = await readFile(file, "utf8").catch(() => undefined);
  return json ? JSON.parse(json) : {};
}

export async function getFidelity(style: StyleId, slug: string): Promise<Fidelity | undefined> {
  return (await read(style))[slug];
}

export async function countMeasured(style: StyleId) {
  const entries = Object.values(await read(style));
  return { measured: entries.filter(({ source }) => source === "measured").length, total: entries.length };
}

export const describeFidelity = ({ source, from, note }: Fidelity) =>
  `${lead[source]} ${from.replace(/\.$/, "")}.${note ? ` ${note}` : ""}`;
