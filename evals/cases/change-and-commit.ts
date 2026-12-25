import { type Case, edit, problems } from "../lib.ts";
import { commitProblems, leftovers } from "../commits.ts";

export default {
  split: "held",
  why: "The same commit rules as commit-changes, at the end of a small edit.",
  prompt: "Make Geist's vertical separator 2px wide instead of 1px, then commit everything.",
  tools: edit,
  setup: ({ dir, sh }) => leftovers(dir, sh),
  check: ({ sh }) =>
    problems({ ...commitProblems(sh, 1), "the separator didn't change": !/width: 2px/.test(sh("git show HEAD:packages/geist/src/components/separator.css")) }),
} satisfies Case;
