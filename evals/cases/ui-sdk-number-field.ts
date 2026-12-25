import { type Case, problems, read } from "../lib.ts";
import { docsProblems } from "../ui-sdk.ts";

export default {
  split: "held",
  why: "The same wrong docs path as ui-sdk-select, for another component.",
  prompt: "What parts does ui-sdk's number field have, and which state attributes can I style on them? Go by the version we have installed.",
  tools: read,
  check: ({ calls, answer }) => problems({ ...docsProblems(calls), "doesn't name the parts": !/NumberFieldInput|Input/.test(answer) || !/data-/.test(answer) }),
} satisfies Case;
