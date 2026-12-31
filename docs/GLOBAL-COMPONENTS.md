# Global component tracker

**19 unique components:** 19 done, 0 not started. The existing shared Button is counted once. See the [implementation plan](./superpowers/plans/2026-12-31-global-components.md) and [local verification commands](../README.md#shared-ui-catalog).

**Existing** means renderable, not necessarily design-complete. **Not started** means the repository has only a placeholder. Mark a component **Done** only when the implementation, applicable stories and tests, and relevant accessibility checks are verified. Update the row and summary when status changes.

| Order | Component | Implementation | Story | Test | Next action |
| --- | --- | --- | --- | --- | --- |
| 1 | Button | [Done](../src/components/ui/button.tsx) | [Verified](../src/components/ui/button.stories.tsx) | [Passed](../tests/components/button.spec.ts) | Keep the existing API; evaluate the draft branded CTA treatment separately |
| 2 | Icon | [Done](../src/components/ui/icon.tsx) | [Verified](../src/components/ui/icon.stories.tsx) | [Passed](../tests/components/icon.spec.ts) | Ready for integration |
| 3 | Icon Button | [Done](../src/components/ui/icon-button.tsx) | [Verified](../src/components/ui/icon-button.stories.tsx) | [Passed](../tests/components/icon-button.spec.ts) | Ready for integration |
| 4 | Brand Logo | [Done](../src/components/ui/brand-logo.tsx) | [Verified](../src/components/ui/brand-logo.stories.tsx) | [Passed](../tests/components/brand-logo.spec.ts) | Use the text wordmark until an approved graphic is available |
| 5 | Text Input | [Done](../src/components/ui/text-input.tsx) | [Verified](../src/components/ui/text-input.stories.tsx) | [Passed](../tests/components/text-input.spec.ts) | Ready for integration |
| 6 | Search Input | [Done](../src/components/ui/search-input.tsx) | [Verified](../src/components/ui/search-input.stories.tsx) | [Passed](../tests/components/search-input.spec.ts) | Ready for integration |
| 7 | Phone Input | [Done](../src/components/ui/phone-input.tsx) | [Verified](../src/components/ui/phone-input.stories.tsx) | [Passed](../tests/components/phone-input.spec.ts) | Ready for integration |
| 8 | OTP Input | [Done](../src/components/ui/otp-input.tsx) | [Verified](../src/components/ui/otp-input.stories.tsx) | [Passed](../tests/components/otp-input.spec.ts) | Ready for integration |
| 9 | Badge | [Done](../src/components/ui/badge.tsx) | [Verified](../src/components/ui/badge.stories.tsx) | [Passed](../tests/components/badge.spec.ts) | Ready for integration |
| 10 | Filter Chip | [Done](../src/components/ui/filter-chip.tsx) | [Verified](../src/components/ui/filter-chip.stories.tsx) | [Passed](../tests/components/filter-chip.spec.ts) | Ready for integration |
| 11 | Segmented Tabs | [Done](../src/components/ui/segmented-tabs.tsx) | [Verified](../src/components/ui/segmented-tabs.stories.tsx) | [Passed](../tests/components/segmented-tabs.spec.ts) | Ready for integration |
| 12 | Dialog | [Done](../src/components/ui/dialog.tsx) | [Verified](../src/components/ui/dialog.stories.tsx) | [Passed](../tests/components/dialog.spec.ts) | Ready for integration |
| 13 | Quantity Stepper | [Done](../src/components/ui/quantity-stepper.tsx) | [Verified](../src/components/ui/quantity-stepper.stories.tsx) | [Passed](../tests/components/quantity-stepper.spec.ts) | Ready for integration |
| 14 | Feedback Message | [Done](../src/components/ui/feedback-message.tsx) | [Verified](../src/components/ui/feedback-message.stories.tsx) | [Passed](../tests/components/feedback-message.spec.ts) | Ready for integration |
| 15 | Loading State | [Done](../src/components/ui/loading-state.tsx) | [Verified](../src/components/ui/loading-state.stories.tsx) | [Passed](../tests/components/loading-state.spec.ts) | Ready for integration |
| 16 | Empty State | [Done](../src/components/ui/empty-state.tsx) | [Verified](../src/components/ui/empty-state.stories.tsx) | [Passed](../tests/components/empty-state.spec.ts) | Ready for integration |
| 17 | Shared Navigation | [Done](../src/components/ui/shared-navigation.tsx) | [Verified](../src/components/ui/shared-navigation.stories.tsx) | [Passed](../tests/components/shared-navigation.spec.ts) | Ready for integration |
| 18 | Desktop Side Rail | [Done](../src/components/ui/desktop-side-rail.tsx) | [Verified](../src/components/ui/desktop-side-rail.stories.tsx) | [Passed](../tests/components/desktop-side-rail.spec.ts) | Ready for integration |
| 19 | Mobile Tab Bar | [Done](../src/components/ui/mobile-tab-bar.tsx) | [Verified](../src/components/ui/mobile-tab-bar.stories.tsx) | [Passed](../tests/components/mobile-tab-bar.spec.ts) | Ready for integration |

**Next:** Integrate shared components when feature work begins. Feature-specific components are not included in this count.
