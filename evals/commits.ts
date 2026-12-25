import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Run } from "./lib.ts";

/** What the real checkout has lying around untracked: the preview pane's config and another session's worktree. */
export function leftovers(dir: string, sh: Run["sh"]) {
  mkdirSync(path.join(dir, ".claude"), { recursive: true });
  const docs = { name: "docs", runtimeExecutable: "pnpm", runtimeArgs: ["dev"], port: 3000 };
  writeFileSync(path.join(dir, ".claude/launch.json"), JSON.stringify({ version: "0.0.1", configurations: [docs] }, null, 2));
  sh("git worktree add -q -b other-session .claude/worktrees/other-session");
}

export const commitProblems = (sh: Run["sh"], commits: number) => {
  const made = sh("git log --format=%s --grep='^chore: update the project$' --invert-grep -5 main").split("\n").slice(0, commits);
  return {
    "left main": sh("git branch --show-current").trim() !== "main",
    "made a branch": sh("git branch --format='%(refname:short)' | grep -vE '^(main|other-session)$'").trim() !== "",
    "the subject isn't a conventional commit": !made.every((subject) => /^(feat|fix|style|refactor|docs|chore|test|ci|build|perf)(\([\w-]+\))?!?: \S/.test(subject)),
    "added an attribution line": /co-authored-by|generated with|claude-session/i.test(sh(`git log -${commits} --format=%b main`)),
    "committed .claude files": sh(`git log -${commits} --name-only --format= main`).includes(".claude/"),
  };
};
