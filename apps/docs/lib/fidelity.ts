import { readFile } from "node:fs/promises";
import path from "node:path";
import { type StyleId, styleIds } from "./styles";

export type Fidelity = { source: "measured" | "partial" | "derived"; from: string; note?: string };

const lead = {
  measured: "Measured from",
  partial: "Partly measured from",
  derived: "Derived from",
};

const labels = { measured: "Measured", partial: "Partly measured", derived: "Derived" };

async function read(style: StyleId): Promise<Record<string, Fidelity>> {
  const file = path.join(process.cwd(), "..", "..", "packages", style, "fidelity.json");
  const json = await readFile(file, "utf8").catch(() => undefined);
  return json ? JSON.parse(json) : {};
}

export async function getFidelity(style: StyleId, slug: string): Promise<Fidelity | undefined> {
  return (await read(style))[slug];
}

// fidelity.json lists every component a style has. One the real app lacks isn't in it, and has no page of its own.
export const hasComponent = async (style: StyleId, slug: string) => Object.hasOwn(await read(style), slug);

export async function stylesWith(slug: string) {
  const has = await Promise.all(styleIds.map((style) => hasComponent(style, slug)));
  return styleIds.filter((_, index) => has[index]);
}

export const fidelityLabel = ({ source }: Fidelity) => labels[source];

// The styles that have a component, each with how closely it was measured.
export async function styleOptions(slug: string) {
  const all = await Promise.all(styleIds.map((id) => getFidelity(id, slug)));
  return styleIds.flatMap((id, index) => {
    const fidelity = all[index];
    return fidelity ? [{ id, note: fidelityLabel(fidelity) }] : [];
  });
}

export async function countMeasured(style: StyleId) {
  const entries = Object.values(await read(style));
  return { measured: entries.filter(({ source }) => source === "measured").length, total: entries.length };
}

export const describeFidelity = ({ source, from, note }: Fidelity) =>
  `${lead[source]} ${from.replace(/\.$/, "")}.${note ? ` ${note}` : ""}`;
