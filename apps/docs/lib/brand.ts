import { readFile } from "node:fs/promises";
import path from "node:path";
import { type StyleId, styles } from "./styles";

export type Logo = { svg: string; dark?: string };
export type Brand = {
  name: string;
  source?: string;
  naming?: string;
  colors: { name: string; hex: string }[];
  typeface?: string;
  wordmark?: Logo;
  icon?: Logo;
};

const read = (file: string) => readFile(file, "utf8").catch(() => undefined);

async function logo(dir: string, name: string): Promise<Logo | undefined> {
  const [svg, dark] = await Promise.all([read(path.join(dir, `${name}.svg`)), read(path.join(dir, `${name}.dark.svg`))]);
  return svg ? { svg: svg.trim(), dark: dark?.trim() } : undefined;
}

async function load(style: StyleId): Promise<Brand | undefined> {
  const dir = path.join(process.cwd(), "..", "..", "packages", style, "brand");
  const json = await read(path.join(dir, "brand.json"));
  if (!json) return undefined;
  const [wordmark, icon] = await Promise.all([logo(dir, "wordmark"), logo(dir, "icon")]);
  return { colors: [], ...JSON.parse(json), wordmark, icon };
}

export async function getBrands() {
  const ids = Object.keys(styles) as StyleId[];
  const entries = await Promise.all(ids.map(async (id) => [id, await load(id)] as const));
  return Object.fromEntries(entries) as Record<StyleId, Brand | undefined>;
}
