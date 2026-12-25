import { readFile } from "node:fs/promises";
import path from "node:path";

export const packages = path.join(process.cwd(), "..", "..", "packages");
export const readPackage = (...parts: string[]) => readFile(path.join(packages, ...parts), "utf8");
export const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");
