# Global Components Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task by task. Update the checkboxes and tracker as work is verified.

**Goal:** Install Storybook and test tooling, then deliver the global component catalog in the approved order.

**Architecture:** Keep generic UI under `src/components/ui/` and colocate `*.stories.tsx` files with the components. Storybook uses the application stylesheet and an Arabic RTL preview; reusable components do not import planner, recipe, or subscription code.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Base UI, Storybook with Next.js/Vite, and Playwright.

**Spec:** [Global component foundation](../specs/2026-12-31-global-components-design.md)

## Global constraints

- Follow [AGENTS.md](../../../AGENTS.md) and the installed Next.js documentation. Preserve the supported Button API and do not upgrade Next.js as part of the setup.
- Arabic (`ar-EG`) RTL stays the app and Storybook default. Defer the LTR locale rollout, but make shared components inherit direction and use logical layout properties. For direction-sensitive changes, check the relevant behavior in an isolated LTR story or test fixture as well as the default RTL preview.
- Every feature change gets a test file. New or changed shared UI gets a story covering meaningful states. Verify keyboard and focus behavior for interactions, and apply SEO checks where public routes or navigation are affected.
- Record each component's implementation, story and test status in the [tracker](../../GLOBAL-COMPONENTS.md). Do not treat placeholder files or a compiling story as completed components.

## Review focus

- The preview document has Arabic language and RTL direction, including dialogs rendered through portals.
- Directional spacing and controls work when direction is reversed in isolation; logos and non-directional icons do not flip.
- Keyboard focus remains visible, including on icon-only controls.
- Phone and OTP values read LTR even when labels and messages read RTL.
- Generic dialogs restore focus to the trigger; steppers do not exceed their bounds.
- Desktop and mobile navigation share destinations, use real links, and mark the current page.

## Task 1: Storybook and the first Button stories

**Files:** `package.json`, `package-lock.json`, `.storybook/main.ts`, `.storybook/preview.ts`, `.gitignore`, `src/components/ui/button.stories.tsx`, `tests/components/button.spec.ts`, `playwright.config.ts`, and `README.md`.

- [x] Verify the registry peer dependencies for matching Storybook and `@storybook/nextjs-vite` versions against the installed Next.js and React versions. Install as dev dependencies. Add `storybook` and `build-storybook` npm scripts. Use the [official Next.js/Vite guide](https://storybook.js.org/docs/get-started/frameworks/nextjs-vite), and configure Storybook's own Tailwind compilation for `src/app/globals.css` so it does not depend on Next.js's Turbopack rules. Ignore the generated static output.
- [x] Configure colocated stories and default the preview iframe's document root to `lang="ar-EG"` and `dir="rtl"`. Use isolated direction overrides in stories or tests where needed; for portaled content, set the fixture direction on the document root. Leave the production app unchanged.
- [x] Add Playwright specs before adding stories. In the Button story, assert the Arabic accessible name, keyboard focus and visible focus indication, and that a disabled Button cannot acquire focus or fire its action. Assert the preview language and direction. Use Playwright's web server configuration to start Storybook and verify the missing story causes the targeted assertions to fail.
- [x] Add Button stories for default, outline, and disabled states. Reuse the existing Button export and review its current visuals against the handoff before changing implementation. If a behavior gap is found, add a focused regression assertion before changing the component.
- [x] Run the Button spec, `npm run build-storybook`, and `npm run lint`. Confirm the catalog shows Button and the preview renders the actual styles. Document the local commands and update the tracker based on the results.

## Task 2: Remaining global foundations

Work in tracker order: **Icon → Icon Button → Brand Logo**. For each row, add a colocated story and a matching `tests/components/<name>.spec.ts`; run the new assertions red, implement the component, then rerun green. Icon tests cover decorative hiding and RTL mirroring for directional icons only. Icon Button tests cover its required accessible name, keyboard activation, and disabled state. Brand Logo tests cover the approved branding alternative text when informative. Update the tracker after each verified component.

## Task 3: Form controls

Work in tracker order: **Text Input → Search Input → Phone Input → OTP Input**. Use the same test-first and story workflow. Text Input tests cover an associated label, description, and error. Search Input tests cover submitting and clearing with accessible controls. Phone and OTP tests check LTR values inside the RTL preview; OTP also covers pasting a complete code and one-time-code autocomplete without hard-coding a backend length.

## Task 4: Shared interactions

Work in tracker order: **Badge → Filter Chip → Segmented Tabs → Dialog → Quantity Stepper**. Use the same test-first and story workflow. Cover noninteractive badge markup, toggled chip semantics, arrow-key tab navigation and panel association, keyboard dismissal and focus restoration for a portaled dialog, and the stepper's minimum and maximum bounds.

## Task 5: Feedback

Work in tracker order: **Feedback Message → Loading State → Empty State**. Use the same test-first and story workflow. Cover text that distinguishes success from error without color, an announced loading status, and useful empty-state text with and without an action.

## Task 6: Global navigation

Work in tracker order: **Shared Navigation → Desktop Side Rail → Mobile Tab Bar**. Use one destination list for both layouts. Test that both render the same destination URLs as native links, designate only the current route with `aria-current="page"`, and follow logical keyboard order. In the mobile preview, verify the final content and focus targets are not covered by the tab bar. Finish by running the targeted component suite, the Storybook build, and lint; reconcile all tracker statuses.
