# Mosaico Page Specification

## Overview

- Target file: `src/app/page.tsx`
- Desktop screenshot: `docs/design-references/ilcapoproduction-mosaico/desktop-1440-fullpage.png`
- Mobile screenshot: `docs/design-references/ilcapoproduction-mosaico/mobile-390-fullpage.png`
- Interaction model: click-driven menu and info overlays, static links, optional mobile video play.

## Computed Styles

### Page
- background: `rgb(0, 0, 0)`
- foreground: `rgb(214, 0, 1)`
- body font: `IvarDisplay, serif`
- secondary font: `HelveticaNeue, sans-serif`

### Header
- desktop position: fixed top `40px`, width `1440px`, z-index `150`
- mobile position: fixed top `20px`, width `390px`, z-index `150`
- text font: `IvarDisplay, serif`
- nav font size: `30px` desktop, `21px` mobile
- color: `rgb(214, 0, 1)`

### Hero
- position: sticky, top `0`
- height: `100dvh`
- width: `100%`
- background media: `object-fit: cover`
- title color: `rgb(214, 0, 1)`
- title size: approximately `120px` desktop, `48px` mobile
- kicker/subtitle font: `HelveticaNeue, sans-serif`, uppercase

### Footer
- background: `rgb(0, 0, 0)`
- color: `rgb(214, 0, 1)`
- padding: `32px 48px` desktop, `32px 24px` mobile
- font: mixed `IvarDisplay` headings and `HelveticaNeue` detail links

## Text Content

- Header: `CONTACTS`, `MENU`
- Hero: `BUCCELLATI`, `MOSAICO`, `BREN HERITAGE FILM`, `INFO`, mobile `PLAY`
- Footer: `CONTACTS`, `INFO@ILCAPOPRODUCTION.COM`, `FOLLOW`, `@ILCAPO_PRODUCTION`, `©2026 - P.IVA 02793910395`, `CREDITS`
- Menu projects: Maison Margiela A Tabi Film; Webuild The Power Of Work; Juventus - Artissima Il Tappeto Verde; Valentino Dans Valentino Le Pavillon Des Folies; Saint Laurent Women's Summer 24; Buccellati Mosaico; Gucci Make The Strange Beautiful; Gucci Maison De L'Amour; Gucci Notes On Gucci; The New York Times The Sounds Of Massimo Bottura's Lasagna; Masseto The Aura Of Masseto.

## Responsive Behavior

- Desktop: nav at corners, logo centered top, hero title centered over background.
- Mobile: nav top at `20px`, logo below nav, content sits around the vertical center, `PLAY` button visible, `INFO` bottom-center.
- Breakpoint: layout changes at approximately `768px`.
