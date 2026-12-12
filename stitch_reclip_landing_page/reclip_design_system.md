---
name: "Reclip Minimal Studio"
description: "A minimal, high-whitespace light-mode design system for Reclip, pairing warm off-white surfaces with crisp ink typography and a single electric indigo accent."
---

## Overview

Reclip's interface embodies **Minimalism** with sharp editorial clarity. Built for creators, editors, and educators who value speed and local ownership over subscription bloat, the visual language relies on generous negative space, crisp typographic hierarchy, and restrained geometry.

- **Palette:** Warm paper background (`#FAFAF8`), pure white elevated cards (`#FFFFFF`), deep ink text (`#111111`), and a single electric indigo accent (`#5B4BFF`) reserved for primary actions and active highlights.
- **Imagery & Icons:** Simple 1.5px stroke line icons (Material Symbols Outlined). Strictly no stock photography and no heavy gradients.

## Colors

The palette is strictly light-mode with high-contrast ink on warm paper, accented by `#5B4BFF` for primary CTAs, active states, and key product highlights.

```yaml
colors:
  primary: "#5B4BFF"
  on-primary: "#FFFFFF"
  primary-container: "#F3EEFF"
  on-primary-container: "#2200A3"
  surface: "#FAFAF8"
  surface-card: "#FFFFFF"
  surface-subtle: "#F1F1EF"
  on-surface: "#111111"
  on-surface-muted: "#5D5F5D"
  outline: "#E2E3E1"
  outline-strong: "#C6C7C5"
  dark-canvas: "#1A1C1B"
  on-dark-canvas: "#FFFFFF"
  success: "#166534"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
```

## Typography

**Inter** drives both headlines and body copy for clean geometric legibility at every scale, paired with **JetBrains Mono** for timestamps, durations, and technical specs. Display and headline levels above `32px` include explicit `-mobile` tokens.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -1.9px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.8px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -1px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.6px
  headline-md:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.3px
  title-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop (`1440px`) uses a centered `1200px` max-width container with generous vertical section rhythm (`96px`–`120px` between sections). Mobile (`390px`) uses a fluid single-column layout with `20px` horizontal padding and `64px` section spacing. All spacing follows an `8px` base grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 96px
  page-margin-sm: 20px
  page-margin-lg: 48px
```

## Elevation & Depth

Cards and containers sit on pure white (`#FFFFFF`) over the `#FAFAF8` page ground, separated by crisp `1px` borders (`#E2E3E1`) and very soft, diffused ambient shadows (`0 4px 20px -2px rgba(17, 17, 17, 0.04)`). No heavy drop shadows, no glassmorphism blur, and no heavy gradients.

## Shapes

Cards, comparison panels, and the interactive app window mockup use a `16px` corner radius (`rounded-lg`). Buttons and inner UI frames use `12px` (`rounded-md`). Audience chips and status pills use `9999px` (`rounded-full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Buttons, links, and accordion panels transition in `150ms` with `ease-out` timing on color, opacity, and transform only.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, plain-spoken, confident, and practical. No hype, no buzzwords, no fabricated social proof.
- **Capitalisation:** Sentence case for all headlines, navigation links, buttons, and labels (except deliberate uppercase advantage headers like `SAVE TIME`, `SAVE MONEY`, `WORK FASTER`).
- **Numbers:** Tabular figures (`tabular-nums`) for all prices (`$9.99`, `$90`, `$180`, `$360`), clip durations (`30s`, `45s`, `60s`), and file sizes (`433 MB`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
