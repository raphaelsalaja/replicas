import { execFileSync } from "node:child_process";

export type Call = { name: string; input: Record<string, unknown>; output: string; error: boolean };

export type Run = {
  /** The throwaway copy of the repo. */
  dir: string;
  calls: Call[];
  /** The agent's last message. */
  answer: string;
  /** Runs a zsh command in the copy and returns its output, whatever its exit code. */
  sh: (command: string) => string;
};

export type Case = {
  /** Tune cases are for iterating on. Held cases are scored only to check that a gain is real. */
  split: "tune" | "held";
  /** The mistake seen in real sessions. */
  why: string;
  prompt: string;
  tools: string[];
  /** Puts the copy in its starting state. Anything left uncommitted is what the agent finds uncommitted. */
  setup?: (run: Pick<Run, "dir" | "sh">) => void;
  /** Returns what went wrong. An empty list is a pass. */
  check: (run: Run) => string[];
};

/** The desktop app and CLI search through the shell, so there is no Grep or Glob tool. */
export const read = ["Bash", "Read"];
export const edit = [...read, "Edit", "Write"];

export const shell = (dir: string) => (command: string) => {
  try {
    return execFileSync("/bin/zsh", ["-fc", command], {
      cwd: dir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 120_000,
    });
  } catch (error) {
    const { stdout = "", stderr = "" } = error as { stdout?: string; stderr?: string };
    return `${stdout}${stderr}`;
  }
};

/** The names of the checks that came out true. */
export const problems = (checks: Record<string, boolean>) => Object.keys(checks).filter((name) => checks[name]);

/** Whether any call's output shows the mistake, such as a command the shell refused to run. */
export const seen = (calls: Call[], pattern: RegExp) => calls.some((call) => pattern.test(call.output));

export const globAborted = (calls: Call[]) => seen(calls, /\(eval\):\d+: no matches found:/);
