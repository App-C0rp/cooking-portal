# Global component foundation

Make it clear which shared UI components exist, which are ready for use, and which to build next. Storybook will show the real components in isolation, with Arabic RTL defaults, and feature tests will protect their behavior.

Ship Arabic RTL first. Keep reusable components direction-aware so a later LTR rollout does not require rebuilding them: inherit direction, use logical layout, and handle directional icons and interactions deliberately. Isolated LTR checks are in scope when useful; LTR locales, routes, translated content, and a language switcher are not.

## Approaches

- **Approved: Global components first.** Prepare the catalog and tests, then start with the existing Button. Build reusable controls before feature-specific compositions.
- **Not selected: Feature-led rollout.** An Iftar-first rollout would validate a complete flow earlier, but would not give the team an independent inventory and build order for shared UI.

## Scope and completion

Track the 19 unique global components listed in the [component tracker](../../GLOBAL-COMPONENTS.md). Reuse the existing Button; the second Button placeholder is not a separate component. Keep global navigation in the last batch. Exclude Iftar, recipe, countdown, and subscription UI from this rollout. A generic dialog is in scope; its use by a feature is not.

Use the existing [design handoff](../../orange-ramadan-design-system/README.md) and [repository rules](../../../AGENTS.md). Show default and meaningful variant or interaction states in Storybook. Add a test file for every new feature and regression coverage when changing component behavior. For a component to be done, its implementation, stories, applicable tests, and accessibility checks must be verified. Apply SEO checks to public routes and crawlable navigation where relevant, not to isolated controls that have no indexing behavior.
