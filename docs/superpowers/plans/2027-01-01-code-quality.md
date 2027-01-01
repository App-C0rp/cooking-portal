# Repository Code Quality Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task by task. Steps use checkboxes for tracking.

**Goal:** Give contributors automatic staged-file fixes and make lint, formatting, and types independently verifiable on pull requests.

**Architecture:** ESLint owns correctness and import ordering; Prettier owns formatting. A Husky pre-commit hook runs lint-staged, while GitHub Actions runs the full non-mutating checks after `npm ci`.

**Tech Stack:** npm, Next.js 16.5.3, ESLint 10 flat config, TypeScript, Prettier, Husky, lint-staged, GitHub Actions, and the existing Storybook and Playwright suite.

**Spec:** [Repository code quality design](../specs/2027-01-01-code-quality-design.md)

## Global Constraints

- Read [AGENTS.md](../../../AGENTS.md) and the installed Next.js ESLint and CLI documentation before editing configuration. Do not upgrade Next.js or touch unrelated workspace files.
- Keep the existing Next.js ESLint presets, strict TypeScript, and the interface convention. Full project type checking stays out of the commit hook.
- Prettier owns formatting: double quotes, semicolons, and two-space indentation. ESLint owns import order. Do not sort Tailwind classes or exports.
- Preserve Arabic RTL, Next.js routes and metadata, and shared component behavior. Work in an isolated checkout for the baseline rewrite.

## Review Focus

- CSS and other side-effect imports retain their placement and relative order (Task 1).
- Type-only imports still pass lint after the sorter and formatter run, without recurring autofixes (Task 1).
- Type checking catches errors from a fresh clone with no generated Next.js files (Task 1).
- Partially staged changes and paths with spaces survive the commit hook without leaking unstaged edits (Task 2).
- Skipping local hooks cannot bypass the required checks, and generated files do not add formatting noise (Tasks 1–3).

## Task 1: Configure and baseline the checks

Implementation finding: The bundled `import/order` rule uses a token API removed in ESLint 10. The plan uses `import-x/order` instead; the import convention is unchanged.

**Files:** Modify `eslint.config.mjs`, `package.json`, and `package-lock.json`; create `.prettierrc.json`, `.prettierignore`, and `tests/tooling/code-quality.test.mjs`. The baseline may mechanically update tracked source, tests, and config.

- [x] Add Node test-runner cases using ESLint's `lintText` API. With an out-of-order TypeScript module, assert a diagnostic with rule ID `import-x/order` and severity `2`. With fixes enabled, assert imports appear in these groups: `node:path`; `next`; `@/lib/utils`; then `../example` and `./example`. Add two adjacent unbound CSS imports inside the fixture and assert they stay between the same groups in the same order. Include a type-only symbol imported as a value and assert the type import is explicit after fixes. Running the same fix pass twice must not produce a second edit. Run `node --test tests/tooling/code-quality.test.mjs` before enabling the rules and confirm the new assertions fail.
- [x] Enable `import-x/order` as an error using the pinned `eslint-plugin-import-x` dependency. Group `builtin`, `external`, `internal`, and combined `parent`/`sibling`/`index`; map `@/` via `import-x/internal-regex`, enable case-insensitive ascending alphabetization and blank lines between groups, and leave `warnOnUnassignedImports` off. Use the same file scope on which the preset exposes the plugin. Add `@typescript-eslint/consistent-type-imports` to the TypeScript override; use inline type specifiers for mixed imports and allow standalone `import type`. Do not enable a competing sort rule or a Prettier import plugin.
- [x] Add compatible, pinned dev versions of `prettier` and `eslint-config-prettier`. Put `eslint-config-prettier/flat` after ESLint's rule configs. Explicitly set double quotes, semicolons, and two spaces; ignore generated Next.js, Storybook, and Playwright output, `.husky/_`, `.superpowers/sdd`, coverage, `next-env.d.ts`, lockfiles, and `docs/orange-ramadan-design-system`. Keep the lint command and add `format` (`prettier --write .`), `format:check` (`prettier --check .`), and `typecheck` (`next typegen && tsc --noEmit`).
- [x] Rerun the tooling test. On a clean checkout, verify `npm run typecheck` generates missing route types and passes; add a temporary included `.ts` probe containing `const count: number = "not a number";` and confirm TS2322, then remove that probe. Put an unformatted probe in an ignored output directory and confirm the formatter ignores it.
- [x] In the isolated checkout, run ESLint autofix and Prettier once. Keep import/style changes in a mechanical-only commit separate from the configuration if committing the rollout. Review changes that move bound imports for implicit initialization side effects. Run `npm run lint`, `npm run format:check`, and `npm run typecheck`; verify `npm run build-storybook` and `npx playwright test tests/components` pass. Fix violations from this rollout; report unrelated baseline failures rather than silently disabling existing checks.

## Task 2: Add the staged-file hook

**Files:** Modify `package.json` and `package-lock.json`; create `.lintstagedrc.json` and `.husky/pre-commit`. This task consumes the lint and format configuration from Task 1.

- [x] Add compatible, pinned Husky and lint-staged dev dependencies. Wire `prepare` to install Husky for contributors, and make `.husky/pre-commit` call the installed lint-staged binary via an npm script. Use `HUSKY=0` in CI, not globally.
- [x] Configure disjoint file patterns. For staged JS/TS variants supported by ESLint, run `eslint --fix --no-warn-ignored` followed by `prettier --write`; for staged CSS, JSON, YAML, Markdown, and HTML run only `prettier --write`. Honor `.prettierignore`, and keep lint-staged's default partial-staging protection. Do not run type checking in the hook.
- [x] Smoke-test a real commit in a disposable checkout after a clean install: stage an unsorted, unformatted file under a path containing spaces and leave an unrelated hunk unstaged. Verify the commit contains the sorted/formatted changes but not the unstaged hunk, which should still be in the worktree. Then stage a syntax error and verify the hook rejects the commit and preserves the staged patch.

## Task 3: Enforce the checks in CI and document them

**Files:** Create `.github/workflows/code-quality.yml`; modify `README.md`. This task consumes the npm scripts and hook setup from Tasks 1–2.

- [x] Add a pull-request workflow, also triggered on pushes to `main`, with a stable `Code quality` job. Use a Node 26.x runner, npm cache keyed by the lockfile, and `HUSKY: "0"`. Run `npm ci`, `npm run lint`, `npm run format:check`, `npm run typecheck`, and `node --test tests/tooling/code-quality.test.mjs` without mutating checked-in files. Keep the job name stable for repository merge protection.
- [x] Run the CI commands from a clean checkout. With hooks disabled, run each check against a separate temporary violation: out-of-order imports, bad formatting, and a type mismatch. Each corresponding command must exit nonzero. Remove the probes and rerun for a clean pass.
- [x] Document setup, commands, import groups, side-effect exceptions, and the difference between staged checks and full CI checks.
- [ ] After a GitHub run publishes the check, require `Code quality` on the target branch and verify it cannot be merged while failing. The workflow has been verified locally, but has not been pushed or run on GitHub.
