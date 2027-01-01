# Repository code quality design

**Goal:** Give the team one set of code conventions, with fast feedback on commits and consistent checks on pull requests.

## Approach

- **CI only:** Simplest local setup, but developers discover style issues after pushing.
- **Fast pre-commit checks and full CI checks (chosen):** Husky and lint-staged fix staged files; CI independently checks the repository. Full project type checking stays out of the commit hook.
- **Full checks before every commit:** Earlier feedback on type errors, but unrelated or unfinished changes can block a small commit. Revisit only if the team wants it and timing supports it.

## Conventions and scope

- Keep the existing Next.js ESLint presets, strict TypeScript, and the interface convention. Add explicit type-only imports and sort bound imports: Node built-ins, third-party packages, `@/` aliases, then relative paths. Alphabetize within groups, separate groups with a blank line, and never auto-move side-effect-only imports. Use `import-x/order` because the bundled `import/order` rule crashes on the blank-line check under ESLint 10.
- Prettier owns formatting: double quotes, semicolons, and two-space indentation. ESLint owns import order. Do not sort Tailwind classes or exports. Exclude generated output, lockfiles, and reference design assets from Prettier.
- Expose npm scripts for linting, formatting, and full type checking. Type checking must work from a fresh install without running the development server. Run non-mutating checks in pull-request CI and use a required status check for merge enforcement.
- Keep the initial import and formatting cleanup separate from behavior changes. Preserve Arabic RTL, Next.js routes and metadata, and shared component behavior. Do not upgrade Next.js or touch unrelated workspace files.
