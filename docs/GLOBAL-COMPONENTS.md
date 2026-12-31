# Global component tracker

**19 unique components:** 1 existing and pending review, 18 not started, 0 done. The empty Button placeholder is excluded because the [shared Button](../src/components/ui/button.tsx) already renders. See the [implementation plan](./superpowers/plans/2026-12-31-global-components.md) for setup and verification steps.

**Existing** means renderable, not necessarily design-complete. **Not started** means the repository has only a placeholder. Mark a component **Done** only when the implementation, applicable stories and tests, and relevant accessibility checks are verified. Update the row and summary when status changes.

| Order | Component | Implementation | Story | Test | Next action |
| --- | --- | --- | --- | --- | --- |
| 1 | Button | Existing | Missing | Missing | Review the shared Button against the handoff; add RTL stories and tests |
| 2 | Icon | Not started | — | — | Define decorative versus meaningful icons and RTL mirroring |
| 3 | Icon Button | Not started | — | — | Compose Button and Icon; require an accessible name |
| 4 | Brand Logo | Not started | — | — | Confirm the logo asset and its accessible text |
| 5 | Text Input | Not started | — | — | Build the shared label, help, and error pattern |
| 6 | Search Input | Not started | — | — | Reuse the text field; cover labeled submit and clear behavior |
| 7 | Phone Input | Not started | — | — | Keep the number LTR inside the RTL layout |
| 8 | OTP Input | Not started | — | — | Cover paste, autofill, and LTR code entry without a fixed service-specific length |
| 9 | Badge | Not started | — | — | Build a non-interactive label with meaningful text |
| 10 | Filter Chip | Not started | — | — | Cover selected and unselected toggle states |
| 11 | Segmented Tabs | Not started | — | — | Cover keyboard navigation and panel associations |
| 12 | Dialog | Not started | — | — | Cover accessible title, dismissal, and focus restoration |
| 13 | Quantity Stepper | Not started | — | — | Cover labeled controls and both quantity bounds |
| 14 | Feedback Message | Not started | — | — | Distinguish error and success without relying on color |
| 15 | Loading State | Not started | — | — | Provide a meaningful loading status |
| 16 | Empty State | Not started | — | — | Support a useful message and optional action |
| 17 | Shared Navigation | Not started | — | — | Define shared destination data and current-route semantics |
| 18 | Desktop Side Rail | Not started | — | — | Render shared destinations as crawlable, keyboard-accessible links |
| 19 | Mobile Tab Bar | Not started | — | — | Reuse destinations and verify safe-area and keyboard behavior |

**Next:** Set up Storybook and component tests, then work on Button. Feature-specific components are not included in this count.
