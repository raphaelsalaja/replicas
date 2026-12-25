# Evals

Tasks that agents kept getting wrong in this repo, run against its real `AGENTS.md`, skills and scripts. Use them to see whether a change to those helps.

```sh
node evals/run.ts                        # every case, three runs each
node evals/run.ts --split tune           # only the cases to iterate on
node evals/run.ts --case commit-changes  # one case, repeatable
node evals/run.ts --dry --runs 1         # score the untouched starting states, which should all fail
```

`--runs` sets the runs per case, `--jobs` how many go at once (4 at most), `--model` the model and `--label` the name of the log folder. `--keep` leaves the copies behind to look at. Runs use your own Claude Code sign-in and count against its limits. Transcripts and scores go to `.match/evals`, which git ignores.

## Adding a case

A case is one file in `cases/`:

- `prompt` is what the agent is asked, worded the way a person would.
- `setup` puts the copy in its starting state. Leave it out to start from a clean checkout.
- `tools` lists what the agent may use. `read` can't edit files except through the shell.
- `check` gets the copy, every tool call with its output, and the final answer. It returns what went wrong, so an empty list is a pass.
- `why` says which real mistake it stands for.
- `split` is `tune` or `held`. Iterate on the tune cases only. A held case tests the same kind of mistake with another task, so if only the tune cases improve, the change fits the eval and not the work.

Write cases from scratch. This repo is public, so nothing from a transcript belongs here.

A case is worth keeping while it still fails without the fix. Run a new one a few times before changing anything, and drop it if it always passes.

## What a run can touch

Each run gets its own copy of the repo, with your uncommitted changes, without `evals/` and without a git remote. The copy is deleted once it's scored. Shell commands run in Claude Code's sandbox, so they can write only inside the copy and can't reach the network. Edits are allowed only inside the copy, and any tool a case doesn't list is refused. Only the project's settings and skills load, not your own.
