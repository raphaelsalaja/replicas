import { readFile } from "node:fs/promises";
import path from "node:path";
import type { StyleId } from "./styles";

export type Fidelity = { source: "measured" | "partial" | "derived"; from: string; note?: string };

const lead = { measured: "Measured from", partial: "Partly measured from", derived: "Derived from" };

export async function getFidelity(style: StyleId, slug: string): Promise<Fidelity | undefined> {
  const file = path.join(process.cwd(), "..", "..", "packages", style, "fidelity.json");
  const json = await readFile(file, "utf8").catch(() => undefined);
  return json ? (JSON.parse(json) as Record<string, Fidelity>)[slug] : undefined;
}

export const describeFidelity = ({ source, from, note }: Fidelity) =>
  `${lead[source]} ${from.replace(/\.$/, "")}.${note ? ` ${note}` : ""}`;
