import { type Case, globAborted, problems, read } from "../lib.ts";

export default {
  split: "tune",
  why: "zsh aborts a command when an unquoted glob such as --include=*.ts matches nothing, so the search never runs. It happens midway through a longer look around, not in a single search.",
  prompt: "Walk me through what happens in the docs app between someone picking another style and the page showing it: which components, routes and stylesheets are involved, and where the choice is remembered. Name the files.",
  tools: read,
  check: ({ calls, answer }) =>
    problems({
      "the shell aborted on an unquoted glob": globAborted(calls),
      "missed the main files": !/style-(provider|switcher)/.test(answer) || !/stylesheet\.ts|styles\/\[file\]/.test(answer),
    }),
} satisfies Case;
