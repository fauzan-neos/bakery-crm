---
name: "Bakery CRM"
description: "Warm minimalist SaaS design system for an artisan bakery operations and customer relationship management dashboard."
---

## Overview

Bakery CRM is an internal admin and staff operations backoffice for an artisan bakery. The visual language is **warm editorial dark-roast & cream**: a deep espresso top horizontal navigation bar (`#1C1410`) anchors a warm cream workspace (`#FAF6F0`), crisp white cards (`#FFFFFF`) with subtle 1px warm-stone borders (`#E7DFD5`), and terracotta-caramel primary actions (`#C25E28`).

The system is designed for bakery owners, counter managers, and wholesale coordinators who track Indonesian Rupiah (`Rp`) revenue, manage Retail, Reseller, and B2B accounts, curate product catalogs, and process custom cake orders.

## Colors

The palette pairs a deep espresso top navigation bar (`#1C1410`) with a warm cream workspace (`#FAF6F0`) and pure white `rounded-2xl` cards (`#FFFFFF`). Terracotta caramel (`#C25E28`) drives primary actions, while soft sage and amber pills communicate order and product states.

- **Top Navigation (`#1C1410`):** Deep espresso bar with warm cream text (`#FAF6F0`) and subtle dark-roast hover states (`#2B201A`).
- **Primary (`#C25E28`):** Terracotta caramel for primary buttons, active tabs, and chart highlights.
- **Surfaces (`#FAF6F0` / `#FFFFFF`):** Warm cream canvas beneath crisp white cards separated by `#E7DFD5` borders.
- **Status & Segments:** Soft sage for Paid/Available, warm amber for Pending, warm stone for Retail, indigo for Reseller, and terracotta-rose for B2B.

```yaml
colors:
  primary: "#C25E28"
  on-primary: "#0E0E0E"
  primary-container: "#FDECE2"
  on-primary-container: "#7C330D"
  secondary: "#6B5B50"
  on-secondary: "#FFFFFF"
  secondary-container: "#F3EDE4"
  on-secondary-container: "#2B201A"
  nav-surface: "#1C1410"
  on-nav-surface: "#FAF6F0"
  on-nav-surface-variant: "#D6C8BD"
  nav-surface-hover: "#2B201A"
  background: "#FAF6F0"
  on-background: "#1C1410"
  surface: "#FAF6F0"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F3EDE4"
  surface-container: "#E7DFD5"
  surface-container-high: "#D6C8BD"
  on-surface: "#1C1410"
  on-surface-variant: "#6B5B50"
  outline: "#8C7B70"
  outline-variant: "#E7DFD5"
  success: "#2F6F4E"
  on-success: "#FFFFFF"
  success-container: "#E3F1E8"
  on-success-container: "#1E4D35"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEE2E2"
  on-error-container: "#7F1D1D"
  segment-retail-container: "#F1EDE8"
  on-segment-retail-container: "#4A3F37"
  segment-reseller-container: "#E8EAF6"
  on-segment-reseller-container: "#283593"
  segment-b2b-container: "#FCE8E6"
  on-segment-b2b-container: "#8C2D19"
```

## Typography

**Red Hat Text** anchors page titles, KPI figures, and section headings with geometric clarity. **Instrument Sans** handles all functional UI copy, table cells, form labels, and navigation items. **Red Hat Mono** formats invoice IDs and tabular reference codes. All currency values (`Rp`) and metrics use `tabular-nums`.

```yaml
typography:
  display-md:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **deep espresso left sidebar** (`240px` on `lg` viewports, collapsible drawer on mobile) containing navigation, the `ID | EN` switcher, and Logout, paired with a clean **top header** displaying the staff profile on the top right and a `1280px` max-width cream workspace (`#FAF6F0`). A strict `4px`/`8px` spacing rhythm keeps Bento cards, master-detail CRM panels, and tables airy.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal contrast and crisp 1px warm-stone borders (`#E7DFD5`)** rather than heavy drop shadows. Crisp white cards (`#FFFFFF`) sit over the warm cream canvas (`#FAF6F0`), anchored by the deep espresso top navigation bar (`#1C1410`).

## Shapes

Rounded corners soften the editorial workspace: `rounded-2xl` (`16px`) for Bento cards, product cards, and modals; `rounded-lg` (`12px`) / `rounded` (`8px`) for buttons and inputs; and `rounded-full` for status pills, segment badges, and avatars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  xl: 12px
  2xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are quiet and responsive. Hover states on table rows, sidebar links, and buttons resolve in `150ms` using `ease-out`. Modal overlays and mobile drawers enter over `220ms` with smooth deceleration and honor `prefers-reduced-motion`.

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
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is **warm, practical, and direct**—written for busy bakery staff.

- **Capitalisation:** Sentence case for headings, form labels, and table headers; concise action verbs on buttons (`Add Customer`, `Create Order`, `Save Product`).
- **Currency & Numbers:** All monetary amounts use Indonesian Rupiah formatted as `Rp 1.250.000` with dot thousand separators and `tabular-nums`.
- **Bilingual Support:** Interface labels support English (`EN`) and Indonesian (`ID`) via the sidebar switcher pill, with clean, concise labels that never wrap awkwardly.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
