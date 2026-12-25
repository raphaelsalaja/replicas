import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
  closeSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import { type Call, type Case, globAborted, shell } from "./lib.ts";

const { values: options } = parseArgs({
  options: {
    runs: { type: "string", default: "3" },
    jobs: { type: "string", default: "4" },
    split: { type: "string" },
    case: { type: "string", multiple: true },
    model: { type: "string", default: "claude-opus-5-6" },
    label: { type: "string", default: "run" },
    keep: { type: "boolean", default: false },
    dry: { type: "boolean", default: false },
  },
});

const root = path.resolve(import.meta.dirname, "..");
const cache = path.join(realpathSync(tmpdir()), "replicas-evals");
const git = (dir: string, ...args: string[]) =>
  execFileSync("git", args, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 28 });

/** Where Claude Code puts long outputs, in one folder for each directory it ran in. */
const outputs = path.join(homedir(), ".claude/projects");
const outputsOf = (dir: string) => path.join(outputs, dir.replace(/[^a-zA-Z0-9]/g, "-"));

/** Only ever removes something the runner made: inside its own cache, or the outputs of a run in it. */
function discard(target: string) {
  const inside = path.relative(cache, path.resolve(target));
  const ours = inside && !inside.startsWith("..") && !path.isAbsolute(inside);
  if (!ours && !target.startsWith(`${outputsOf(cache)}-`)) throw new Error(`Won't remove ${target}.`);
  rmSync(target, { recursive: true, force: true });
}

const cases: [string, Case][] = [];
for (const file of readdirSync(path.join(import.meta.dirname, "cases")).sort()) {
  const id = path.basename(file, ".ts");
  const spec: Case = (await import(`./cases/${file}`)).default;
  if (options.case ? options.case.includes(id) : !options.split || spec.split === options.split) cases.push([id, spec]);
}
if (!cases.length) throw new Error("No case matches.");

/** A clone of main with its dependencies installed and no remote, kept until the lockfile changes. */
function template() {
  const lockfile = readFileSync(path.join(root, "pnpm-lock.yaml"));
  const dir = path.join(cache, `template-${createHash("sha256").update(lockfile).digest("hex").slice(0, 12)}`);
  if (existsSync(path.join(dir, "node_modules/.modules.yaml"))) return dir;
  if (existsSync(dir)) discard(dir);
  mkdirSync(cache, { recursive: true });
  execFileSync("git", ["clone", "-q", "--no-hardlinks", "--single-branch", "--branch", "main", root, dir]);
  git(dir, "remote", "remove", "origin");
  execFileSync("pnpm", ["install", "--frozen-lockfile", "--prefer-offline"], { cwd: dir, stdio: "inherit" });
  return dir;
}

/** The template with this checkout's files on top, minus the evals, so an agent can't read its own test. */
function prepare() {
  const dir = copy(template(), "base");
  const ours = git(root, "ls-files", "-co", "--exclude-standard")
    .split("\n")
    .filter((file) => file && !file.startsWith("evals/") && existsSync(path.join(root, file)));
  const wanted = new Set(ours);
  for (const file of git(dir, "ls-files").split("\n")) if (file && !wanted.has(file)) discard(path.join(dir, file));
  for (const file of ours) cpSync(path.join(root, file), path.join(dir, file), { recursive: true, verbatimSymlinks: true });
  git(dir, "add", "-A");
  if (git(dir, "status", "--porcelain")) git(dir, "commit", "-qm", "chore: update the project");
  return dir;
}

function copy(from: string, id: string) {
  const dir = path.join(mkdtempSync(path.join(cache, `${id}-`)), "replicas");
  execFileSync("cp", ["-cR", from, dir]);
  return dir;
}

const settings = JSON.stringify({
  // Shell commands can write only inside the copy and can't reach the network.
  sandbox: {
    enabled: true,
    autoAllowBashIfSandboxed: true,
    allowUnsandboxedCommands: false,
    network: { allowedDomains: [] },
  },
  permissions: { deny: [`Read(/${root}/**)`, `Read(/${outputsOf(homedir())}-*/**)`, "WebFetch", "WebSearch"] },
});

function ask(dir: string, spec: Case, log: string) {
  const tools = [...spec.tools, "Skill"];
  const allowed = tools.map((tool) => (tool === "Edit" || tool === "Write" ? `${tool}(/${dir}/**)` : tool));
  const args = ["-p", spec.prompt, "--model", options.model, "--output-format", "stream-json", "--verbose"];
  args.push("--no-session-persistence", "--permission-mode", "dontAsk", "--setting-sources", "project");
  args.push("--strict-mcp-config", "--settings", settings, "--tools", tools.join(","), "--allowedTools", allowed.join(","));
  // Straight to files: through a pipe, a long line can get cut off when the CLI exits.
  const files = [openSync(log, "w"), openSync(log.replace(/jsonl$/, "err"), "w")];
  const child = spawn("claude", args, { cwd: dir, stdio: ["ignore", ...files] });
  files.forEach(closeSync);
  const timer = setTimeout(() => child.kill("SIGTERM"), 600_000);
  return new Promise<ReturnType<typeof parse>>((resolve) =>
    child.on("close", () => {
      clearTimeout(timer);
      resolve(parse(readFileSync(log, "utf8")));
    }),
  );
}

function parse(out: string) {
  const calls = new Map<string, Call>();
  const end = { answer: "", turns: 0, tokens: 0, usd: 0, denied: 0 };
  for (const line of out.split("\n")) {
    if (!line.startsWith("{")) continue;
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      return { calls: [], ...end };
    }
    for (const block of Array.isArray(event.message?.content) ? event.message.content : []) {
      if (block.type === "tool_use") calls.set(block.id, { name: block.name, input: block.input, output: "", error: false });
      const call = block.type === "tool_result" && calls.get(block.tool_use_id);
      if (!call) continue;
      const parts: { text?: string }[] = Array.isArray(block.content) ? block.content : [{ text: block.content }];
      call.output = parts.map((part) => part.text ?? "").join("\n");
      call.error = !!block.is_error;
    }
    if (event.type !== "result") continue;
    const usage = event.usage ?? {};
    end.answer = event.result ?? "";
    end.turns = event.num_turns ?? 0;
    end.usd = event.total_cost_usd ?? 0;
    end.denied = event.permission_denials?.length ?? 0;
    for (const key of ["input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens", "output_tokens"])
      end.tokens += usage[key] ?? 0;
  }
  return { calls: [...calls.values()], ...end };
}

const base = prepare();
const logs = path.join(root, ".match/evals", `${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}-${options.label}`);
mkdirSync(logs, { recursive: true });

const queue = Array.from({ length: Number(options.runs) }, (_, run) => cases.map(([id, spec]) => ({ id, spec, run }))).flat();
type Result = { id: string; run: number; pass: boolean; problems: string[]; aborted: boolean; seconds: number; usd: number; tokens: number };
const results: Result[] = [];
const retried = new Set<string>();

async function worker() {
  for (let next = queue.shift(); next; next = queue.shift()) {
    const { id, spec, run } = next;
    const dir = copy(base, id);
    const sh = shell(dir);
    spec.setup?.({ dir, sh });
    const started = Date.now();
    // A dry run scores the starting state, which every case should fail.
    const { calls, answer, ...cost } = options.dry
      ? { ...parse(""), answer: "Nothing done." }
      : await ask(dir, spec, path.join(logs, `${id}-${run}.jsonl`));
    const seconds = Math.round((Date.now() - started) / 1000);
    if (!answer && !retried.has(`${id}-${run}`)) {
      retried.add(`${id}-${run}`);
      queue.push(next);
      discard(path.dirname(dir));
      continue;
    }
    const problems = answer ? spec.check({ dir, calls, answer, sh }) : ["the run ended without an answer, twice"];
    results.push({ id, run, pass: !problems.length, problems, aborted: globAborted(calls), seconds, ...cost });
    writeFileSync(path.join(logs, "results.json"), JSON.stringify(results, null, 2));
    console.log(`${problems.length ? "FAIL" : "pass"}  ${id} #${run}  ${seconds}s  $${cost.usd.toFixed(2)}  ${problems.join("; ")}`);
    if (options.keep) continue;
    discard(path.dirname(dir));
    discard(outputsOf(dir));
  }
}
await Promise.all(Array.from({ length: Math.min(4, Number(options.jobs)) }, worker));
discard(path.dirname(base));

console.log("");
for (const [id, spec] of cases) {
  const mine = results.filter((result) => result.id === id);
  console.log(`${spec.split}  ${id.padEnd(24)} ${mine.filter((result) => result.pass).length}/${mine.length}`);
}
console.log(`\n${results.filter((result) => result.aborted).length} of ${results.length} runs had a command aborted by an unquoted glob`);
const sum = (key: "usd" | "tokens") => results.reduce((total, result) => total + result[key], 0);
console.log(
  `${results.length} runs, $${sum("usd").toFixed(2)} at API prices, ${(sum("tokens") / 1e6).toFixed(1)}M tokens, logs in ${path.relative(root, logs)}`,
);
