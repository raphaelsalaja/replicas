import { hasFeature } from "@/lib/manifests";
import type { StyleId } from "@/lib/styles";
import { controlSheets } from "./controls";
import { fieldSheets } from "./fields";
import { popupSheets } from "./popups";
import { axis } from "./states";

const sheets = { ...controlSheets, ...fieldSheets, ...popupSheets };

export const drawSheet = (style: StyleId, slug: string) =>
  sheets[slug]?.({
    variants: axis(style, slug, "variant"),
    sizes: axis(style, slug, "size"),
    shapes: axis(style, slug, "shape"),
    has: (feature) => hasFeature(style, slug, feature),
  });
