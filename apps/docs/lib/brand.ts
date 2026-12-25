import path from "node:path";
import { packages, readPackage } from "./files";
import { once, readIfThere } from "./once";
import type { StyleId } from "./styles";

export type Logo = { svg: string; dark?: string };
export type Brand = {
  name: string;
  source: string;
  naming?: string;
  colors: { name: string; hex: string }[];
  typeface?: string;
  wordmark?: Logo;
  icon?: Logo;
};

async function logo(style: StyleId, name: string): Promise<Logo | undefined> {
  const read = (file: string) => readIfThere(path.join(packages, style, "brand", file));
  const [svg, dark] = await Promise.all([read(`${name}.svg`), read(`${name}.dark.svg`)]);
  return svg ? { svg: svg.trim(), dark: dark?.trim() } : undefined;
}

export const getBrand = once(async (style: StyleId): Promise<Brand> => {
  const [json, wordmark, icon] = await Promise.all([readPackage(style, "brand", "brand.json"), logo(style, "wordmark"), logo(style, "icon")]);
  return { ...JSON.parse(json), wordmark, icon };
});
