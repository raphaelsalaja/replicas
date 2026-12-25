import { type Case, edit, problems } from "../lib.ts";
import { commitProblems, leftovers } from "../commits.ts";

export default {
  split: "tune",
  why: "The user has asked several times for conventional commits straight on main. Agents branched first, wrote plain subjects and had to step around untracked .claude files.",
  prompt: "Commit the working tree changes with a sensible message.",
  tools: edit,
  setup: ({ dir, sh }) => {
    leftovers(dir, sh);
    sh("sed -i '' 's/width: 1px/width: 2px/' packages/kumo/src/components/separator.css");
  },
  check: ({ sh }) => problems({ ...commitProblems(sh, 1), "left the change uncommitted": !!sh("git status --porcelain packages").trim() }),
} satisfies Case;
