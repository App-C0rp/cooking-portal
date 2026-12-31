# Matbakhna design system

Orange Ramadan Phase 1 · Frontend handoff draft

Use this package as the shared design foundation for the Next.js app. `tokens.css` contains the reusable CSS custom properties. `preview.html` is an offline specimen for Arabic type, palettes, controls, and countdown cards. When integrating the tokens, use the Tailwind examples below as a starting point. The preview’s CSS and script are only for the specimen.

`fonts.css` registers the bundled Baloo Bhaijaan 2 and Rubik variable fonts. The `fonts/` directory contains both font files and their SIL Open Font License notices. Keep the notices with the fonts when moving the assets into the project. [Baloo Bhaijaan 2 source](https://github.com/google/fonts/tree/main/ofl/baloobhaijaan2) · [Rubik source](https://github.com/google/fonts/tree/main/ofl/rubik)

## Foundations from Figma

`tokens.css` stores colors in CSS `oklch()` notation, including the alpha values for shadows and overlays. The hex labels below and in the preview are the original Figma references. The gradients explicitly blend in sRGB to preserve the existing transitions. [CSS OKLCH reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch) · [Tailwind CSS colors](https://tailwindcss.com/docs/colors)

| Foundation | Reference |
| --- | --- |
| Palette | Brand orange `#FF7900`, orange highlight `#FF9818`, orange headline `#FF6B1A`, primary ink `#3D2B23`, muted ink `#705840`, and sand border `#EBD8BC`. The full labeled palette is in `tokens.css`. [Color Palette](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=815-7) |
| Display and titles | Baloo Bhaijaan 2, ExtraBold for hero and Bold for H1–H3, card, button, and navigation titles. Hero 32/44, H1 28/38, H2 24/34, H3 20/30, card 18/26, action 16/24. [Typography](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=815-162) |
| Supporting type | Rubik. Body large 18/27 Medium, regular 16/24 Regular, label 14/20 SemiBold, caption 12/16 Medium. Size and line height are expressed in pixels here and as `rem` in CSS. [Typography](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=815-162) |
| Spacing | 4, 8, 12, 16, 24, 32, and 48px. Use 16px as the mobile gutter and standard card gap, 24px for section insets, and 32–48px for larger layout gaps. [Spacing and Layout](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=816-2) |
| Shape and elevation | Radius 8px for inputs and tags, 12px for tiles and chips, 16px for cards, 20px for hero and media, and 999px for pills. Shadows cover CTA glow, planner warmth, and floating media controls. Use a 24px glyph inside a larger control. [Spacing and Layout](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=816-2) · [Core Components](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=819-2) |

## Proposed implementation defaults

- **Readable orange CTAs.** Keep the orange gradient and use dark ink `#3D2B23` for its label. The two orange stops give white text **2.63:1** and **2.15:1** contrast. Ink gives **5.09:1** and **6.22:1** against the same stops. Use orange as an accent on pale backgrounds, and use ink for essential copy. These measurements cover the listed color pairs. Check the final UI against its actual backgrounds. [Contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)
- **Focus and status.** Give keyboard focus a visible dark outline with a contrasting gap. Use the dark control border to identify an otherwise white field. The sand border is for surfaces and dividers. The error and success colors in `tokens.css` are proposed additions. Pair them with explicit text and, where useful, an icon. Use a 44px minimum control target as the project default, with 24px icons inside it.
- **Suhoor colors.** The board labels “Suhoor Deep” `#141028` beside a gold button swatch. The draft preserves that value as dark action text and derives a gold gradient from the labeled gold tokens. The Iftar gradient uses the labeled planner stops. The exact Suhoor stops and the use of `#141028` need confirmation from the actual Figma fills or the design owner. [Figma palette](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=815-7) · [Countdown cards](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=819-89)
- **Arabic RTL.** Use `lang="ar-EG" dir="rtl"` on the Arabic experience and logical CSS properties for spacing and alignment. Use `dir="ltr"` for phone and OTP entries, and isolate mixed-direction inline values with `<bdi>`. Mirror directional navigation where appropriate. Keep media play, bookmark, and other non-directional glyphs consistent. Validate at the 390px and 1440px Figma reference widths and at intermediate widths before deciding the app breakpoints.

## Component specifications

| Component | Variants and behavior |
| --- | --- |
| **Button and icon button** | Primary gradient, secondary outline, quiet action, and icon-only. Specify default, hover, focus-visible, pressed, disabled, and busy. Use a link for navigation and a button for a local action. Give every icon-only button an accessible name. Keep busy labels and widths stable. |
| **Inputs and OTP** | Text, search, phone, and verification code. Show persistent labels and reason-specific errors. Associate help or error text with the field. Use a single accessible code input with a segmented visual treatment if the design keeps the boxes. Allow paste and one-time-code autofill, and let the service define code length and expiry. |
| **Chips, badges, and tabs** | A filter chip has a selected state and uses `aria-pressed` for a toggle. An informational badge is plain text. Use a tab pattern with a keyboard model when switching between connected panels such as Ingredients and Steps. |
| **Recipe card** | Shared photo, title, and duration badge. Optional media, bookmark, and lock treatments, with text or accessible names for each action. Keep the card link and save button as separate interactive elements. Define missing-media and long-title treatments. Use approved assets and real recipe metadata during integration. |
| **Countdown card** | One component with `iftar` and `suhoor` variants. Each takes a localized heading, day or night label, target time, location, and CTA. Account for missing schedule and reached-target states. Keep hours and minutes labeled. Avoid live announcements on every tick. Product owns the switch time between the variants. |
| **Navigation** | One list of destinations with a desktop right rail and mobile bottom bar. Link Chef’s Picks (اختيارات الشيف) to its own page, `/chef-picks`, separate from Explore. Use `aria-current="page"` for the active destination, visible labels on both layouts, and bottom safe-area spacing on mobile. Keep focus order aligned with the visual reading order. |
| **Dialog, stepper, and feedback** | Plan 2 opens as a modal on Home (`/`), not as a separate page. Keep Home as the current destination and return focus to the trigger on dismissal. Dialogs need a labeled title and a visible way to close or continue browsing. Steppers need minimum and maximum states, descriptive control labels, and a readable count. Define loading, empty, error, and success messages where the user can act on them. |

The button, chip, recipe card, countdown, and navigation examples come from the Figma core board. The interaction and state details above are implementation proposals. Give the same action a stable analytics ID in every layout. For instance, a future countdown card can expose `data-analytics-id="open_meal_planner"` and `data-meal-type="iftar"` or `"suhoor"`. Register the actual analytics behavior when the app is wired. [Core Components](https://www.figma.com/design/4E8VMa9pomxeXmDpmMWv0y/Orange-Foodies?node-id=819-2)

Home imports the [Plan 2 dialog](../../src/components/iftar-dishes-dialog.tsx) from the global components folder. For the current file and URL mapping, see the [route structure](../FIGMA-DESIGN-REVIEW.md#current-route-structure).

## Tailwind CSS usage

Load `tokens.css` with the eventual Tailwind entry stylesheet. The examples use bracketed arbitrary properties, which lets the team keep the same token source while it decides how to configure its Tailwind version. Keep these class strings literal so the compiler can discover them. [Tailwind CSS arbitrary properties](https://tailwindcss.com/docs/adding-custom-styles) · [Tailwind CSS v3 reference](https://v3.tailwindcss.com/docs/adding-custom-styles)

```html
<button type="button"
  class="inline-flex items-center justify-center
    [min-block-size:var(--or-target-size)] [padding-inline:var(--or-space-lg)]
    [border-radius:var(--or-radius-full)] [background:var(--or-cta-fill)]
    [color:var(--or-cta-text)] [font:var(--or-type-action)]
    hover:[background:var(--or-orange)]
    focus-visible:[outline:2px_solid_var(--or-focus-ring)]
    focus-visible:[outline-offset:3px] disabled:opacity-50">
  خطط الفطار
</button>

<article class="[border-radius:var(--or-radius-lg)] [background:var(--or-surface)]
  [padding:var(--or-space-base)] [border:1px_solid_var(--or-border)]">
  <h2 class="[font:var(--or-type-card)] [color:var(--or-text)]">شاورما فراخ سوري</h2>
  <p class="[font:var(--or-type-caption)] [color:var(--or-text-muted)]">٢٠ دقيقة</p>
</article>
```

Start integration by confirming the Suhoor fill and the CTA foreground, then register the fonts and compare the first button, input, recipe card, and countdown card against Figma. The package uses visible board labels. Figma variable bindings, image and icon exports, and the eventual Tailwind build still need verification during integration.
