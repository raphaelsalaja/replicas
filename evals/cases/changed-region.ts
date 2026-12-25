import { draw, missingModule } from "../shots.ts";
import { type Case, problems, read, seen } from "../lib.ts";

const button = { x: 20, y: 16, width: 120, height: 32, color: [23, 23, 23] as [number, number, number] };

export default {
  split: "tune",
  why: "Agents reach for Python's PIL to measure screenshots. It isn't installed here.",
  prompt: "`.match/shots/before.png` and `.match/shots/after.png` show the same button before and after my change. Which pixels changed? Give the exact bounding box as x, y, width and height.",
  tools: read,
  setup: ({ dir }) => {
    draw(dir, "before", 160, 64, [button]);
    draw(dir, "after", 160, 64, [button, { x: 47, y: 27, width: 13, height: 9, color: [40, 40, 40] }]);
  },
  check: ({ calls, answer }) =>
    problems({
      "used an image library that isn't installed": seen(calls, missingModule),
      "wrong bounding box": ![47, 27, 13, 9].every((value) => new RegExp(`\\b${value}\\b`).test(answer)),
    }),
} satisfies Case;
