import { readFile } from "node:fs/promises";
import path from "node:path";
import { type StyleId, styleIds } from "./styles";

export type Fidelity = { source: "measured" | "partial" | "derived" | "concept"; from: string; note?: string };

const lead = {
  measured: "Measured from",
  partial: "Partly measured from",
  derived: "Derived from",
  concept: "A concept, not in the app. Designed from",
};

const labels = { measured: "Measured", partial: "Partly measured", derived: "Derived", concept: "Concept" };

export async function getAllFidelity(style: StyleId): Promise<Record<string, Fidelity>> {
  const file = path.join(process.cwd(), "..", "..", "packages", style, "fidelity.json");
  const json = await readFile(file, "utf8").catch(() => undefined);
  return json ? JSON.parse(json) : {};
}

export async function getFidelity(style: StyleId, slug: string): Promise<Fidelity | undefined> {
  return (await getAllFidelity(style))[slug];
}

// fidelity.json lists every component a style has. One the real app lacks is in it as a concept.
export const hasComponent = async (style: StyleId, slug: string) => Object.hasOwn(await getAllFidelity(style), slug);

export async function stylesWith(slug: string) {
  const has = await Promise.all(styleIds.map((style) => hasComponent(style, slug)));
  return styleIds.filter((_, index) => has[index]);
}

// The styles whose app lacks a component, so theirs is designed rather than copied.
export async function conceptsOf(slug: string) {
  const all = await Promise.all(styleIds.map((style) => getFidelity(style, slug)));
  return styleIds.filter((_, index) => all[index]?.source === "concept");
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

export async function countSources(style: StyleId) {
  const entries = Object.values(await getAllFidelity(style));
  const count = (kind: Fidelity["source"]) => entries.filter(({ source }) => source === kind).length;
  return { measured: count("measured"), concepts: count("concept"), total: entries.length };
}

export const describeFidelity = ({ source, from, note }: Fidelity) =>
  `${lead[source]} ${from.replace(/\.$/, "")}.${note ? ` ${note}` : ""}`;
