<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## API Integration Rules

- Always consult [docs/API_CONTRACTS.md](docs/API_CONTRACTS.md) before implementing
  or modifying API integrations.
- Follow the documented request and response contracts.
- Do not assume undocumented API behavior.
- Do not invent request or response properties.
- Preserve backend property names and data types.
- Report inconsistencies between the API documentation
  and existing implementations before making changes.
- Request clarification when an API contract is incomplete
  or ambiguous.
- Do not modify API contracts without verified evidence.

## Documentation Security

All generated documentation must be safe to commit
to the project's authorized GitHub repository.

- Never include real credentials, tokens, cookies,
  passwords, or API keys.
- Replace sensitive examples with placeholders.
- Remove real customer data.
- Flag confidential endpoints and internal infrastructure.
- Review generated files for sensitive information
  before marking the task complete.
- Do not commit or push files without my approval.

## Code style

- Keep ternary expressions to one level. `isRich ? "rich" : "standard"` is fine; do not put another ternary in the condition or either branch. Use an `if` statement or a named intermediate value instead.

## TypeScript conventions

- Use `interface` for named object shapes, including component props. Use `extends` when the interface adds fields to another object type.
- Use `type` for unions, tuples, and aliases that only name an existing or derived type (for example, `Omit<…>` or `StoryObj<…>`).

## SEO and accessibility

Consider SEO and accessibility in every implementation. For any change that affects users or public pages, verify the relevant checks below before marking it done.

- **SEO:** Decide whether each new or changed route should be indexed. For public, indexable pages, use descriptive, localized titles and descriptions via Next.js metadata, make the primary content available in rendered HTML without requiring interaction, and use crawlable links. Keep canonical URLs, sitemap entries, and indexing directives consistent. Keep private and personalized routes out of the sitemap, and verify that they are not indexable; indexing directives do not replace access control.
- **Recipe pages:** When a public recipe page qualifies for Recipe structured data, use only facts visible on that page and validate the markup. Verify the rendered metadata and indexing behavior for affected routes rather than relying only on the source configuration.
- **Accessibility:** Aim for WCAG 2.2 AA. Use semantic HTML, meaningful headings, accessible names and form labels, appropriate alternative text, and sufficient contrast. Verify affected interactions with a keyboard, including focus order, visible focus, and focus restoration for dialogs. Preserve Arabic language and RTL reading order, with LTR inputs where needed (for example, phone numbers and OTP codes).
- **Verification:** Add automated assertions for relevant SEO or accessibility behavior to the feature's tests. Pair automated accessibility checks with a manual keyboard and focus check for changed interactive UI.

## Text direction

- Arabic (`ar-EG`) and RTL are the app and Storybook defaults for the current rollout. Full LTR locale support is planned for later; do not add an LTR locale, route, or language switcher as part of current component work.
- Build shared components to inherit the surrounding `dir` rather than hard-coding RTL. Use logical CSS properties or utilities for direction-dependent layout (for example, inline-start spacing instead of left spacing). Mirror directional arrows as appropriate, not logos or non-directional icons. Intentionally LTR values such as phone numbers and OTP codes are exceptions, not a separate locale.
- Verify current RTL behavior. When a shared component has direction-sensitive layout or interactions, also check it in an isolated LTR wrapper or test fixture, without changing the app or Storybook default.

## Components, Storybook, and tests

- Add a test file with every new feature. Test observable behavior, including relevant error and accessibility states. Add regression coverage when changing existing behavior.
- Add or update a colocated Storybook story for new or changed shared UI. Show meaningful variants and interaction states in the Arabic RTL preview. Stories do not replace the feature's test file.
- Update the [global component tracker](docs/GLOBAL-COMPONENTS.md) with the implementation, story, test, and next action. Mark a component done only after the applicable checks pass.

## Feature structure and responsive implementation

- Follow the [project architecture](docs/ARCHITECTURE.md). Keep Next.js
  entries in `src/app` thin and put each implemented business feature in
  `src/features/<feature>/`: `page.tsx` composes the screen, `components/`
  holds feature UI, `hooks/` holds feature hooks, and `lib/` holds services,
  contracts, and non-React logic. Create folders only when they have a
  responsibility.
- Keep reusable primitives in `src/components/ui`, shared navigation and
  layout pieces in `src/components/layout`, app-wide configuration in
  `src/config`, generic helpers in `src/lib`, and shared design tokens in
  `src/styles`.
- Use direct `@/` imports across layers and relative imports within a feature
  or shared component group. Features must not import routes or another
  feature's internals; shared modules must not depend on features. Keep
  server-only data access out of client module graphs.
- For Figma-led features, review and identify both the mobile and desktop
  frames before coding. Implement and verify mobile first, then adapt the same
  feature for wider screens. Use the existing responsive utilities and design
  tokens, test intermediate widths and both sides of layout changes, and
  treat Figma reference widths as test targets, not breakpoint values.
- Before implementing a feature, check the installed packages, lockfile,
  shared components, and current framework guidance. Reuse compatible
  libraries first. Before adding a dependency, verify its support for the
  locked framework versions, the applicable server/client runtime, and
  relevant RTL and accessibility behavior.
