import { readFile } from "node:fs/promises";
import path from "node:path";
import type { StyleId } from "./styles";

const packages = path.join(process.cwd(), "..", "..", "packages");

async function inline(file: string): Promise<string> {
  let css = await readFile(file, "utf8");
  for (const [statement, target] of css.matchAll(/@import\s+["']([^"']+)["'];/g)) {
    const local = target.startsWith(".") && !target.endsWith("fonts.css");
    const body = local ? await inline(path.resolve(path.dirname(file), target)) : "";
    css = css.replace(statement, () => body);
  }
  return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n{2,}/g, "\n");
}

export const stylesheet = (style: StyleId) => inline(path.join(packages, style, "src", "styles.css"));
