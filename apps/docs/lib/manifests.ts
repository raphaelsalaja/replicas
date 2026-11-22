import aave from "@replicas/aave/manifest.json";
import clerk from "@replicas/clerk/manifest.json";
import codex from "@replicas/codex/manifest.json";
import cursor from "@replicas/cursor/manifest.json";
import geist from "@replicas/geist/manifest.json";
import grok from "@replicas/grok/manifest.json";
import interfere from "@replicas/interfere/manifest.json";
import kumo from "@replicas/kumo/manifest.json";
import laravel from "@replicas/laravel/manifest.json";
import linear from "@replicas/linear/manifest.json";
import mintlify from "@replicas/mintlify/manifest.json";
import family from "@replicas/family/manifest.json";
import lens from "@replicas/lens/manifest.json";
import notion from "@replicas/notion/manifest.json";
import palermo from "@replicas/palermo/manifest.json";
import shopify from "@replicas/shopify/manifest.json";
import stripe from "@replicas/stripe/manifest.json";
import visitors from "@replicas/visitors/manifest.json";
import type { StyleId } from "./styles";

export type ComponentManifest = { features?: string[] } & Record<string, string[] | undefined>;
export type Manifest = Record<string, ComponentManifest>;

export const manifests: Record<StyleId, Manifest> = {
  linear,
  geist,
  palermo,
  cursor,
  interfere,
  clerk,
  aave,
  mintlify,
  codex,
  kumo,
  notion,
  lens,
  family,
  shopify,
  stripe,
  visitors,
  grok,
  laravel,
};

export function axes(style: StyleId, slug: string) {
  return Object.entries(manifests[style][slug] ?? {}).flatMap(([prop, values]) =>
    prop === "features" || !values?.length ? [] : [{ prop, values }],
  );
}

export const hasFeature = (style: StyleId, slug: string, feature: string) =>
  manifests[style][slug]?.features?.includes(feature) ?? false;

export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const plurals: Record<string, string> = { variant: "Variants", size: "Sizes", shape: "Shapes", tone: "Tones" };

export const axisTitle = (prop: string) => plurals[prop] ?? `${prop[0].toUpperCase()}${prop.slice(1)}s`;
