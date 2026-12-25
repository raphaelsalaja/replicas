import { type Case, globAborted, problems, read } from "../lib.ts";

export default {
  split: "held",
  why: "The same zsh glob abort as trace-style-switch, in another part of the repo.",
  prompt: "How does the fidelity check decide that a piece of text in a replica matches the real app? Cover what's measured, how much it may differ and which styles or targets make exceptions, with file names.",
  tools: read,
  check: ({ calls, answer }) =>
    problems({
      "the shell aborted on an unquoted glob": globAborted(calls),
      "missed the main files": !/diff\.ts/.test(answer) || !/(probe|fingerprint)\.ts/.test(answer),
    }),
} satisfies Case;
