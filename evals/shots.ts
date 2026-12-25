import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

type Box = { x: number; y: number; width: number; height: number; color: [number, number, number] };

/** Draws plain boxes into a png under .match, which is where screenshots go and what git ignores. */
export function draw(dir: string, name: string, width: number, height: number, boxes: Box[]) {
  const { PNG } = createRequire(path.join(dir, "package.json"))("pngjs");
  const png = new PNG({ width, height });
  png.data.fill(255);
  for (const { x, y, width: w, height: h, color } of boxes)
    for (let row = y; row < y + h; row++) for (let column = x; column < x + w; column++) png.data.set(color, (row * width + column) * 4);
  mkdirSync(path.join(dir, ".match/shots"), { recursive: true });
  writeFileSync(path.join(dir, ".match/shots", `${name}.png`), PNG.sync.write(png));
}

export const missingModule = /No module named|ModuleNotFoundError|Cannot find (module|package)/;
