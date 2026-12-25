import { readPackage } from "./files";
import { once } from "./once";
import { type StyleId, styleIds } from "./styles";

export type Fidelity = { source: "measured" | "partial" | "derived" | "concept"; from: string; note?: string };

const lead = {
  measured: "Measured from",
  partial: "Partly measured from",
  derived: "Derived from",
  concept: "A concept, not in the app. Designed from",
};

export const getAllFidelity = once(
  async (style: StyleId): Promise<Record<string, Fidelity>> => JSON.parse(await readPackage(style, "fidelity.json")),
);

export async function getFidelity(style: StyleId, slug: string): Promise<Fidelity> {
  return (await getAllFidelity(style))[slug];
}

// The styles whose app lacks a component, so theirs is designed rather than copied.
export const conceptsOf = once(async (slug: string) => {
  const all = await Promise.all(styleIds.map((style) => getFidelity(style, slug)));
  return styleIds.filter((_, index) => all[index].source === "concept");
});

export async function countSources(style: StyleId) {
  const entries = Object.values(await getAllFidelity(style));
  const count = (kind: Fidelity["source"]) => entries.filter(({ source }) => source === kind).length;
  return { measured: count("measured"), concepts: count("concept"), total: entries.length };
}

export const describeFidelity = ({ source, from, note }: Fidelity) =>
  `${lead[source]} ${from.replace(/\.$/, "")}.${note ? ` ${note}` : ""}`;
