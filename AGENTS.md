## ui-sdk

Before using ui-sdk, follow the `ui-sdk` skill. `@ui-sdk/react` isn't installed at the root, so its docs are in `packages/ui/node_modules/@ui-sdk/react/docs/`:

- Read `llms.txt` first, then the page you need in `components/`. List that folder instead of guessing a file name.
- To build a new component, also search `core.md` by heading and read `rendering.md`.
- The docs and the `.d.ts` files are the API. Don't read or search the compiled `.js` in `dist/`.

## Shell

- The shell is zsh. One glob that matches nothing aborts the whole command line, so never leave one unquoted. Quote patterns and paths with brackets: `--include='*.ts'`, `'apps/docs/app/(docs)/[style]/page.tsx'`.
- To list files, use `git ls-files 'packages/*/src/*.css'` instead of `ls` with a glob. To search, use `git grep -n <pattern> -- '*.ts' '*.css'`. Both skip `node_modules` and other sessions' worktrees.
- Python has no PIL or numpy. Measure images with `magick`, or in Node with `pngjs` and `pixelmatch` from the root.

## Commits

- Commit straight to `main`. Don't create a branch, open a pull request or push unless asked. In a worktree that already has its own branch, stay on that branch.
- Use conventional commits with a scope, such as `fix(linear): …`, and no attribution lines.
- Stage the files you changed by name.

## Checking work

- `pnpm fidelity:check <style> [slug...]` checks only the components you changed. It takes several styles (`geist,clerk`) or `all` and captures six pages at once, so don't write a sweep script or loop over slugs. It needs the docs running, and `FIDELITY_URL` says where.
- `pnpm typecheck` checks the docs app and the fidelity code. Plain `tsc` fails in a new worktree, before Next has written its route types.
- Run anything longer than a minute in the background, in a call of its own, and carry on until it reports back. Don't `sleep`, poll a log or put it at the end of an edit script.
