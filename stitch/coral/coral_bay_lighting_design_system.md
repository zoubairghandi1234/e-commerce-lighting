---
name: "Coral Bay Lighting"
description: "Architectural and decorative lighting e-commerce design system for Coral Bay Lighting (Casablanca & Morocco), pairing deep forest green and luminous yellow accents with crisp white surfaces."
---

## Overview

Coral Bay Lighting is a refined, architectural lighting e-commerce experience tailored for Morocco (Casablanca showroom & nationwide delivery). The visual language combines **Minimalism** and **Modern Editorial** clarity: pure white canvases, soft neutral product frames, generous whitespace, and crisp hairline borders let sculptural luminaires take center stage. Deep forest green anchors primary actions and brand authority, while warm luminous yellow accents evoke illumination and highlight wattage, promotions, and key badges.

## Colors

The palette preserves the Coral Bay Lighting brand identity: deep forest green (`#0B4F32`) from the wordmark and warm luminous yellow (`#FFD400`) from the lightning-bolt emblem, set against pure white (`#FFFFFF`) and soft light neutral gray (`#F5F6F7`) product containers.

- **Primary (`#0B4F32`):** Used for the top utility bar, primary CTA buttons ("Acheter maintenant", "Explorer le catalogue", featured "Ajouter au panier", "Confirmer la commande"), active badges, and hero display headings.
- **Accent (`#FFD400`):** Used sparingly for lighting/wattage tags, subtle promotional highlights, and emblem accents, paired with deep dark brown-black (`#231B00`) text for high contrast.
- **Surfaces & Neutrals:** Pure white (`#FFFFFF`) main canvas, soft light gray (`#F5F6F7`) for product image containers, warm sand (`#F3ECE4`) for the hero banner, and crisp thin borders (`#E5E7EB`).

```yaml
colors:
  primary: "#0B4F32"
  on-primary: "#FFFFFF"
  primary-hover: "#003921"
  primary-container: "#EAF3EA"
  on-primary-container: "#0B4F32"
  accent: "#FFD400"
  on-accent: "#231B00"
  accent-soft: "#FFF0C6"
  on-accent-soft: "#3B2F00"
  hero-sand: "#F3ECE4"
  on-hero-sand: "#0B4F32"
  surface: "#FFFFFF"
  on-surface: "#111827"
  surface-container: "#F5F6F7"
  on-surface-variant: "#5C6370"
  surface-muted: "#F0F1F2"
  outline: "#E5E7EB"
  outline-strong: "#C5C7C8"
  star: "#0E5134"
  success: "#0E5134"
  on-success: "#FFFFFF"
  warning: "#B45309"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A high-contrast pairing from Google Fonts: **Playfair Display** brings refined serif editorial authority to hero headlines and display accents (echoing the CORAL BAY LIGHTING wordmark), while **Raleway** delivers clean, geometric modern sans-serif legibility for navigation, product titles, technical subtitles, and checkout forms. **Source Code Pro** is reserved for promo codes, SKUs, and order references.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Raleway"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Raleway"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop-first e-commerce layout centered in a `1280px` max-width container with `24px` (`32px` on wide screens) horizontal page padding and a 4-column product grid (`24px` gutters). Mobile layouts collapse cleanly to 1 or 2 columns on a `16px` gutter. All spacing follows a strict `4px` / `8px` rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Flat architectural hierarchy using tonal surface contrast (`#FFFFFF` canvas vs `#F5F6F7` product tiles) and crisp `1px` hairline borders (`#E5E7EB`). Drop shadows are avoided on product cards and categories; only slide-over drawers or floating overlays may use a subtle diffused ambient shadow (`0 12px 32px rgba(17, 24, 39, 0.12)`).

## Shapes

Clean, approachable geometry: product image containers and summary cards use `10px` rounded corners (`rounded-card`), inputs and category tiles use `8px` (`rounded-DEFAULT`), and all CTA buttons, filter pills, and search bars use full pill rounding (`9999px` / `rounded-full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  card: 10px
  lg: 14px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Subtle, crisp transitions (`150ms ease-out`) on button hover states, filter pills, finish swatches, and wishlist icons. Drawers slide smoothly in `250ms` with deceleration. No decorative looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Language & Tone:** French (`fr-MA`), warm, architectural, and trustworthy. Concise technical clarity ("Laiton brossé • LED 2700K") paired with reassuring local service ("Showroom Casablanca • Livraison partout au Maroc").
- **Currency & Numbers:** Always format prices in Moroccan Dirhams with space thousands separator and `MAD` suffix (e.g., `2 490 MAD`, `3 850 MAD`) using `tabular-nums`.
- **Action Labels:** Clear verb-first French CTAs ("Explorer le catalogue", "Ajouter au panier", "Acheter maintenant", "Commander", "Confirmer la commande").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
