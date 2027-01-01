# Project architecture

The cooking portal uses the Next.js App Router. Routes define URLs, metadata,
and layout composition. Features own screens and business logic. Shared code
provides reusable building blocks without knowing which feature calls them.

## Folder structure

```text
src/
├── app/
│   ├── (auth)/
│   ├── (portal)/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── sitemap.ts
├── features/
│   └── home/
│       ├── page.tsx
│       ├── components/
│       ├── hooks/
│       └── lib/
├── components/
│   ├── layout/
│   └── ui/
├── config/
├── lib/
└── styles/
public/
tests/
├── components/
├── features/
└── tooling/
docs/
```

| Location                                                | Responsibility                                                                                                                                                                                         |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`src/app`](../src/app)                                 | Next.js route entries, layouts, metadata, special files, and the global stylesheet entry. The route groups do not add URL segments. Keep heading-only placeholders here until they have feature logic. |
| [`src/features`](../src/features)                       | Feature screens, feature-owned UI, state, data access, schemas, and domain logic. Home is the current example.                                                                                         |
| [`src/components/ui`](../src/components/ui)             | Reusable primitives and their colocated stories. Keep the shadcn UI alias here.                                                                                                                        |
| [`src/components/layout`](../src/components/layout)     | Shared navigation and layout pieces, with colocated stories. A route or feature decides when to render them and which destinations it enables.                                                         |
| [`src/config`](../src/config)                           | App-wide configuration consumed across entry points, such as the public site origin used by metadata and the sitemap.                                                                                  |
| [`src/lib`](../src/lib)                                 | Generic helpers, such as the class-name utility. Do not put feature services here.                                                                                                                     |
| [`src/styles`](../src/styles)                           | Shared design tokens. The app and Storybook load them through the same global stylesheet.                                                                                                              |
| [`public`](../public), [`tests`](../tests), [`docs`](.) | Static assets; Playwright feature and component suites and Node tooling tests; project documentation and API contracts.                                                                                |

## Feature ownership and imports

- Compose a feature screen in `features/<feature>/page.tsx`. The route entry
  imports or re-exports that screen and retains route metadata and segment
  configuration. Route groups and layouts describe routing, not feature
  ownership.
- Use `components/` for feature UI, `hooks/` for feature React hooks, and
  `lib/` for feature services, schemas, and pure logic. Keep service-owned
  schemas and inferred types together while small; split them into separate
  files when independently useful. Create only folders that hold real code.
- Routes may import a feature screen and shared modules. Features may use
  shared modules but must not depend on route files or another feature's
  internals. Shared modules must not import features or routes. Keep an
  implementation feature-owned until there are concrete shared consumers.
- Use direct `@/` imports across feature and shared boundaries and relative
  imports locally. Avoid barrel files that hide dependencies or mix server
  and client exports. Use kebab-case directories, PascalCase React symbols,
  and camelCase hooks beginning with `use`. Name services, standalone types,
  schemas, constants, and utilities with suffixes such as `.service.ts`,
  `.types.ts`, `.schema.ts`, `.constants.ts`, and `.utils.ts`. Use an
  `interface` for named object shapes and `type` for unions, tuples, and aliases.

## Adding a feature

1. Identify the existing route or add a thin App Router entry when a new URL
   is needed. Decide its indexing policy and review the installed Next.js
   documentation before coding.
2. Reuse existing primitives and navigation. Keep business rules and
   feature-only components in the feature. Add shared modules only for actual
   shared behavior.
3. Consult the [API contracts](API_CONTRACTS.md) before any integration.
   Preserve backend names and types; clarify undocumented behavior rather
   than guessing. Keep server data access and environment reads out of client
   module graphs. Add `"use client"` only at interactive boundaries that
   need it. Reuse compatible dependencies first; before proposing a new one,
   check it against the lockfile, the intended runtime, and RTL and accessibility
   needs.
4. Add behavior tests under [feature tests](../tests/features) and cover
   relevant errors, accessibility, and rendered SEO. For shared UI, colocate
   an Arabic RTL story, verify direction-sensitive behavior in isolated LTR,
   and update the [component tracker](GLOBAL-COMPONENTS.md). Use logical CSS
   properties and verify keyboard access and focus behavior.
