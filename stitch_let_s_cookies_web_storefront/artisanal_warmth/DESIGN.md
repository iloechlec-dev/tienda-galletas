---
name: Artisanal Warmth
colors:
  surface: '#fff8f7'
  surface-dim: '#ffcfc8'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e6'
  surface-container-high: '#ffe2dd'
  surface-container-highest: '#ffdad5'
  on-surface: '#2f1410'
  on-surface-variant: '#544244'
  inverse-surface: '#472824'
  inverse-on-surface: '#ffedea'
  outline: '#877273'
  outline-variant: '#dac1c2'
  surface-tint: '#99424f'
  primary: '#611726'
  on-primary: '#ffffff'
  primary-container: '#7e2e3b'
  on-primary-container: '#ff9da8'
  inverse-primary: '#ffb2b9'
  secondary: '#79545d'
  on-secondary: '#ffffff'
  secondary-container: '#fdced8'
  on-secondary-container: '#79555e'
  tertiary: '#3a3126'
  on-tertiary: '#ffffff'
  tertiary-container: '#52473b'
  on-tertiary-container: '#c5b6a7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdadc'
  primary-fixed-dim: '#ffb2b9'
  on-primary-fixed: '#400010'
  on-primary-fixed-variant: '#7b2b39'
  secondary-fixed: '#ffd9e0'
  secondary-fixed-dim: '#e9bbc5'
  on-secondary-fixed: '#2e131b'
  on-secondary-fixed-variant: '#5f3d46'
  tertiary-fixed: '#f1e0d0'
  tertiary-fixed-dim: '#d4c4b5'
  on-tertiary-fixed: '#221a10'
  on-tertiary-fixed-variant: '#504539'
  background: '#fff8f7'
  on-background: '#2f1410'
  surface-variant: '#ffdad5'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '700'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The brand personality is artisanal, comforting, indulgent, and delightfully approachable. It balances the warmth of a neighborhood bakery with the crisp polish of a modern, upscale direct-to-consumer gourmet brand. Every interaction should evoke the olfactory delight of fresh vanilla, melting chocolate chips, and browned butter straight from the oven.

The design style combines **Minimalism** with **Tactile / Warm Gourmet** nuances. Generous warm-cream negative space frames rich photography of textural cookies, soft frosted packaging, and decadent toppings. Crisp structural typography is paired with invitingly round, pillowy geometry (full pill CTAs, gentle 24px container corners, and warm tactile button states) to create an intuitive, craveable digital storefront.

## Colors

The palette is rooted in artisanal confection and warm culinary heritage:

- **Primary (`#7E2E3B`)**: A deep wine burgundy that serves as the visual signature for primary CTAs, active interactive states, badges, and brand identity anchors.
- **Secondary (`#F5C6D0`)**: A delicate powdered pastel pink inspired by bakery gift boxes, delivering a soft touch to highlight pills, counter accents, and interactive hovers.
- **Tertiary (`#F3E2D2`)**: A warm sand dough tone used for card surfaces, featured builder trays, module backgrounds, and subtle decorative borders.
- **Neutral (`#3B1E1A`)**: A deep bittersweet chocolate brown used for headlines, high-contrast readable body text, bold icons, and heavy grounded footer sections, avoiding harsh pure blacks.
- **Canvas (`#FDF6EE`)**: A soft warm cream base that infuses the entire interface with a warm, oven-fresh ambiance. Pure white (`#FFFFFF`) is reserved exclusively for elevated product cards and floating selection modules to create natural pop and clarity.

## Typography

The typographic system utilizes a pairing of expressive warmth and pristine legibility:

- **Headlines & Labels (Plus Jakarta Sans)**: Rendered in weights 700 and 800 with tight tracking (-0.02em to -0.01em). Its geometric curves and rounded counters mimic the organic, friendly forms of baked goods while remaining unmistakably premium.
- **Body Text (Inter)**: Set with generous line heights (1.5–1.6) to guarantee effortless readability across ingredient descriptions, allergy disclaimers, checkout flows, and nutritional details.

## Layout & Spacing

The layout is built upon an adaptive 12-column fluid grid system engineered for food commerce:

- **Desktop (>= 1024px)**: 12 columns with 24px (`1.5rem`) gutters and a centered maximum content container of 1200px. Margins expand adaptively up to 48px to maintain breathing room.
- **Tablet (768px - 1023px)**: 8 columns with 20px gutters and 32px side margins. Product grids shift cleanly into 2 or 3 columns.
- **Mobile (< 768px)**: 4 columns with 16px (`1rem`) gutters and 20px margins. Product carousels transform into horizontal snapping rails with peek previews.

Vertical rhythm adheres strictly to multiples of 8px. Spacing between independent page sections spans `space-xl` to double `space-xl` (40px to 80px) to give product hero photography and box configurators ample room to stand out.

## Elevation & Depth

Visual hierarchy uses warm, ambient diffusion rather than harsh technical shadows:

- **Base Canvas**: Flat `#FDF6EE` cream, grounding the environment in an organic bakery aesthetic.
- **Sand Level**: Flat or subtly inset `#F3E2D2` containers used to segment feature blocks, weekly rotation counters, and box-builder staging areas.
- **Floating Cards (Elevation 1)**: Pure white `#FFFFFF` product cards receive a soft, warm-tinted shadow (`0 8px 24px -4px rgba(59, 30, 26, 0.06)`).
- **Interactive Hovers & Overlays (Elevation 2)**: Actionable cards and active dropdowns lift smoothly on hover (`0 14px 32px -6px rgba(126, 46, 59, 0.12)`), establishing a direct physical cue of lift and tactility.
- **Modals & Flyouts (Elevation 3)**: Cookie detail drawers and cart flyouts utilize `0 24px 48px -12px rgba(59, 30, 26, 0.22)` alongside a 30% frosted cream backdrop blur (`backdrop-filter: blur(8px)`).

## Shapes

The design uses a roundedness token of `3` (pill-centric and ultra-curved):

- **Buttons & Interactive Badges**: Always rendered as full pills (`border-radius: 9999px`) to maintain a friendly, soft aesthetic.
- **Cards & Primary Modules**: Feature oversized corners (`24px` / `rounded-3xl`) to reinforce the plump, oven-baked look.
- **Thumbnail Images & Inner Media**: Styled with `16px` to `20px` curvature, matching the contour of outer cards without sharp edges.

## Components

### Buttons
- **Primary Action**: Pill-shaped (`rounded-full`), solid burgundy `#7E2E3B` background, pure white bold text. On hover, shifts to `#67242F` with a subtle transform scale (`scale-[1.02]`).
- **Secondary Action**: Pill-shaped, transparent fill with a 2px `#7E2E3B` outline and `#7E2E3B` text. On hover, fills with light pastel `#F5C6D0` with no border shift.
- **Tertiary / Quick Add**: Pill or circular floating buttons with burgundy `#7E2E3B` background and a pure white plus icon (`+`) positioned at the bottom-right corner of cookie cards.

### Cards
- **Product Card**: Pure white `#FFFFFF` surface, `24px` radius, internal padding of `16px`. Features a top-aligned rounded cookie image, bold title in `#3B1E1A`, two-line truncated ingredient description in `#7E2E3B` (muted), bold price tag, and an integrated circular `+` button.
- **Box Builder Tray**: `#F3E2D2` sand container with `24px` radius. Shows slots (e.g., 4, 6, 12 pack) with dotted empty states and filled cookie thumbnails upon selection.

### Badges & Pill Chips
- **Bakery Badges**: Full pill with pastel pink `#F5C6D0` background, rich chocolate `#3B1E1A` text, paired with warm brown inline line icons (e.g., "Horneadas a Diario", "Ingredientes Premium").
- **Countdown Pills**: Multi-segment pill with `#F3E2D2` base and deep wine `#7E2E3B` numeric blocks highlighting "Días" and "Horas" until menu rotation.

### Input Fields & Controls
- **Newsletter / Search**: Full pill shape with a pure white `#FFFFFF` background, subtle `#F3E2D2` border, deep chocolate `#3B1E1A` placeholder, and an embedded circular wine-red arrow submit button pinned to the right edge.
- **Counter Controls**: Pill container with minus, quantity count, and plus icons styled in deep wine burgundy.