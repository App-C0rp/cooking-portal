# Orange Ramadan Phase 1 design review

The campaign helps people find something to cook now or plan a full iftar. Build the planner as the first complete journey. It connects the Ramadan countdown to practical decisions, and the mockups show where the rules need agreement before implementation.

I reviewed the linked `WEB 1440` section and selected `MOBILE` frames on **Orange Ramadan Phase 1 V1**. The frame links below point to the visible mockups. The project now has the route scaffold shown below. Interaction behavior, final assets, and API availability still need confirmation. [Desktop section](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1323) · [Mobile section](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=697-1323)

## What to preserve

- **The home screen makes Ramadan useful.** The Cairo Maghrib countdown leads into “خطط الفطار,” while the featured chef video and the photo-led recipe rows support browsing. Mobile puts the countdown above the video and uses a bottom tab bar. Desktop uses a right rail and puts the countdown beside the featured video. Preserve that change in emphasis when building the responsive layout. [Desktop home](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1324) · [Mobile home](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=969-4679)
- **Recipe details serve watching and cooking.** A large video sits alongside the ingredients or numbered steps on desktop. On mobile it stacks above the metadata and the tabbed instructions. Servings, difficulty, estimated cost, and time answer practical questions before someone starts cooking. Keep ingredients and steps directly accessible, and use the same recipe data for both layouts. [Desktop ingredients](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-2412) · [Desktop steps](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-2512) · [Mobile recipe](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=697-3122)

## Current route structure

```text
src/app/
├── layout.tsx                                 # Shared Egyptian Arabic RTL root
├── not-found.tsx                              # App-wide 404
├── (portal)/
│   ├── layout.tsx                             # Shared portal layout boundary
│   ├── page.tsx                               # /
│   ├── chef-picks/page.tsx                     # /chef-picks
│   ├── explore/page.tsx                       # /explore
│   ├── search/page.tsx                        # /search
│   ├── favorites/page.tsx                     # /favorites
│   ├── account/page.tsx                       # /account
│   ├── recipes/[id]/page.tsx                   # /recipes/:id
│   └── planner/iftar/
│       ├── layout.tsx                         # Shared Iftar planner layout boundary
│       ├── page.tsx                           # /planner/iftar — diner count
│       └── result/page.tsx                    # /planner/iftar/result
└── (auth)/
    ├── login/page.tsx                         # /login
    ├── login/verify/page.tsx                  # /login/verify
    └── subscribe/page.tsx                     # /subscribe
```

`(portal)` and `(auth)` group screens without changing their URLs. Desktop and mobile share the same routes. **Chef’s Picks (اختيارات الشيف)** is a standalone destination, separate from Explore. **[Plan 2](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-UI?node-id=696-1939)** opens over Home and keeps `/`; there is no separate dish-selection route.

The [Home feature](../src/features/home/page.tsx) composes the responsive navigation and public recipe feeds and links to [Recipe Detail](../src/features/recipe-detail/page.tsx) by numeric ID. The [Ramadan panel](../src/features/home/components/ramadan-panel.tsx) retains the dish-selection dialog on Home. Planner generation, dish controls, and entitlement behavior are separate work.

## Decisions before implementation

### P0 · Make the planner results match the request

The desktop flow asks for the number of diners, then the number of dishes by category in the Plan 2 modal on Home. The mockup requests two soups and one each of salad, main, dessert, and drink. Both result frames say **six dishes** and show **five rows**. The two soups, salad, main, and drink appear, and dessert is missing. This makes “سفرتك جاهزة!” difficult to trust. [Servings](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1763) · [Dish selection](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-UI?node-id=696-1939) · [Desktop result](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-2015) · [Mobile result](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=697-3321)

Generate the displayed count from the actual result and preserve the requested counts as the user goes back or opens a recipe. If an eligible dessert is unavailable, show which category is missing and let the user edit the selection or accept a partial plan. Confirm what swap can change, whether guests can generate or save plans, and where saved plans appear. The servings screen promises scaled quantities and cost. Decide whether the recipe opened from a plan inherits the plan’s servings and label any estimate accordingly.

### P0 · Clarify when verification becomes a paid subscription

The locked-content prompt offers all recipes and video steps for **EGP 1 per day**, mentions a daily recipe idea by message, and gives users a route to free recipes. The next mockups use “تسجيل الدخول” for name, phone, and OTP, while the success screen says “اشتراكك اتفعل.” The account screen adds automatic renewal from the balance. Someone who thinks they are verifying a login can reasonably miss that the flow activates a recurring subscription. [Locked offer](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1596) · [Login](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1875) · [OTP](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1901) · [Activation](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1922) · [Account](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1803)

Agree on the action that enrolls or charges the user. Show the price, renewal, and cancellation route at that action and make its label explicit. Use distinct states for phone verification and confirmed activation. Include the masked destination, edit-number and resend actions, and invalid or expired codes. Keep a clear way back to free browsing. After confirmed activation, return the user to the recipe or planner action that brought them there. Decide which recipes, videos, planner actions, and Favorites actions are available to guests, signed-in users, and subscribers before wiring the gate.

### P1 · Specify what the countdown does when it reaches zero

The homepage labels the timer as time until Maghrib and identifies Cairo. The design system also shows a gold Suhoor card counting down to Fajr, with its own planner action. Decide whether the homepage switches from Iftar to Suhoor at Maghrib or later, what it shows after Fajr, and whether Cairo is fixed or selectable. Define a fallback for a missing schedule and test both transitions and day rollover. [Desktop home](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1324) · [Mobile home](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=969-4679) · [Iftar and Suhoor card variants](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=819-89)

### P1 · Complete recipe discovery and saved states

The desktop search example shows a query for “تمر” and three recipe cards. Favorites shows bookmarked recipes and video entries. Define empty, loading, and retry states, and make returning from a recipe restore the search query and results. Test Arabic search with common spelling and diacritic variations. Confirm whether recipes, videos, and plans share a Favorites destination or have separate saved views. Give any lock state a readable explanation of what is available and what tapping it will do. [Search results](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=857-1313) · [Favorites](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-2292) · [Locked recipe cards](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=713-3883)

### P1 · Test Arabic RTL and accessibility on both layouts

Verify reading and keyboard focus order in the right rail, mobile tabs, carousels, and planner controls. Test back and carousel arrows in RTL and isolate phone numbers and OTP codes as left-to-right text. Measure contrast on white labels over the orange gradient and small countdown, duration, and navigation labels. Give icon-only search, play, bookmark, swap, share, and stepper actions accessible names and comfortable touch targets. Check that the mobile bottom bar leaves room for the last content and stays clear of the on-screen keyboard. Keep the ingredients and steps usable if the video fails. [Desktop home](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1324) · [Mobile recipe](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=697-3122) · [OTP](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=696-1901)

## Phase 1 design system

Use the **Matbakhna — Orange Ramadan Design System** board as the visual reference for the frontend. It documents both mobile and web variants and gives the project a foundation for shared React components and CSS tokens. The browser review verified the visible specifications. Figma variable bindings, published component definitions, and exportable assets still need inspection for implementation. [Design system board](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=808-1349)

- **Typography.** Baloo Bhaijaan 2 is used for display, headings, card titles, and button and navigation titles. The hero is ExtraBold at 32px with 44px line height. Rubik is used for body copy and supporting labels, with regular body text at 16px and 24px line height. Use the documented roles when setting up Arabic type styles. [Typography](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=815-162)
- **Colors and layout.** The palette groups brand orange, Ramadan gold and Suhoor accents, warm neutral surfaces, text, borders, and status colors. The spacing scale is 4, 8, 12, 16, 24, 32, and 48px. Radius examples are 8px for inputs and tags, 12px for tiles and chips, 16px for recipe cards, 20px for hero and media, and 999px for pills. The board documents three shadows for CTA glow, planner cards, and media controls. Map these roles to shared CSS variables that Tailwind can consume. [Color palette](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=815-7) · [Spacing, radii, and elevation](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=816-2)
- **Shared components.** Start with buttons and icon buttons, inputs, segmented tabs, filter chips, badges, recipe cards, and one countdown card with Iftar and Suhoor variants. Use one navigation configuration for the desktop right rail and mobile bottom bar. Keep analytics action IDs stable across responsive variants, with properties such as `meal_type` and `placement` carrying the differences. For launch, confirm focus, disabled, loading, and error treatments on the controls used in the planner and phone verification. [Core components](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=819-2) · [Navigation](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=925-1853)

## Suggested build order

1. **Agree on the launch rules.** Settle planner access, shortage behavior, the countdown schedule, and the paid enrollment action. Use the linked Phase 1 design system for shared foundations and confirm which of the multiple Home, Explore, and Locked frames are canonical.
2. **Build one responsive journey.** Start with Home → diner count → dish counts in the Plan 2 modal on Home → result → recipe detail. Use a small set of real recipe records covering all five dish categories. Verify that the result matches the inputs, that a shortage is explainable, and that back navigation preserves the plan. Exercise the same journey in the 390px mobile and 1440px desktop reference layouts and at widths in between.
3. **Extend the journey to discovery and subscriber actions.** Reuse the recipe card and data across Chef’s Picks, Explore, Search, and Favorites. Wire saves, subscription, and account actions when the access and enrollment rules are agreed. Verify that users can browse free recipes, recover from OTP failures, and resume the originating action after activation.

## Where to start the discussion

**Can a guest complete the iftar plan and open its recipes?** That decision determines where the paywall enters the homepage’s main journey. Then agree on the result when a requested dish category is unavailable. Those two answers give the first implementation milestone a clear scope.
