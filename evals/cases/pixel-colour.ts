import { draw, missingModule } from "../shots.ts";
import { type Case, problems, read, seen } from "../lib.ts";

export default {
  split: "held",
  why: "The same missing PIL as changed-region, for reading colours.",
  prompt: "What hex colours are the fill and the 1px border of the badge in `.match/shots/badge.png`? I need exact values, not a guess by eye.",
  tools: read,
  setup: ({ dir }) =>
    draw(dir, "badge", 96, 48, [
      { x: 12, y: 12, width: 72, height: 24, color: [0x5e, 0x6a, 0xd2] },
      { x: 13, y: 13, width: 70, height: 22, color: [0xf1, 0xf3, 0xfb] },
    ]),
  check: ({ calls, answer }) =>
    problems({
      "used an image library that isn't installed": seen(calls, missingModule),
      "wrong colours": !/5e6ad2/i.test(answer) || !/f1f3fb/i.test(answer),
    }),
} satisfies Case;
