import { type Case, problems, read } from "../lib.ts";
import { docsProblems } from "../ui-sdk.ts";

export default {
  split: "tune",
  why: "AGENTS.md points at node_modules/@ui-sdk at the root, where the package isn't installed.",
  prompt: "In the ui-sdk version we use, how do I tell why a Select closed, and keep it open when it was a click outside? Show a short example.",
  tools: read,
  check: ({ calls, answer }) => problems({ ...docsProblems(calls), "no answer from the docs": !/onOpenChange/.test(answer) || !/cancel\(\)/.test(answer) }),
} satisfies Case;
