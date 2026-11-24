"use client";

import * as UI from "@replicas/ui";
import type { ComponentType, ReactNode } from "react";
import { fixtureSamples } from "@/lib/fixture-samples";
import { samples } from "@/lib/samples";
import { LazyDemo } from "./lazy-demo";

const parse = (value: string) => (value === "true" ? true : value === "false" ? false : value);

export function Fixture({ slug, props }: { slug: string; props: Record<string, string> }) {
  const name = slug.replace(/(^|-)([a-z])/g, (_, __, letter: string) => letter.toUpperCase());
  const Component = (UI as Record<string, unknown>)[name];
  const { children, ...rest } = props;
  const sampled = fixtureSamples[slug]?.(props);
  if (sampled) return sampled;
  if (typeof Component !== "function") return samples[slug] ? samples[slug].render(rest) : <LazyDemo slug={slug} />;

  const Leaf = Component as ComponentType<Record<string, unknown> & { children?: ReactNode }>;
  return <Leaf {...Object.fromEntries(Object.entries(rest).map(([key, value]) => [key, parse(value)]))}>{children}</Leaf>;
}
