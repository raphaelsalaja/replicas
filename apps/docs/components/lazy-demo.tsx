"use client";

import { type ComponentType, lazy, Suspense } from "react";

type Module = Record<string, unknown>;

const cache = new Map<string, ComponentType>();

function load(key: string, factory: () => Promise<Module>, name: string) {
  let component = cache.get(key);
  if (!component) {
    component = lazy(() => factory().then((module) => ({ default: module[name] as ComponentType })));
    cache.set(key, component);
  }
  return component;
}

export function LazyDemo({ slug }: { slug: string }) {
  const Component = load(slug, () => import(`../demos/${slug}.tsx`), "default");
  return (
    <Suspense>
      <Component />
    </Suspense>
  );
}

export function LazyExample({ slug, name }: { slug: string; name: string }) {
  const Component = load(`${slug}#${name}`, () => import(`../examples/${slug}.tsx`), name);
  return (
    <Suspense>
      <Component />
    </Suspense>
  );
}
