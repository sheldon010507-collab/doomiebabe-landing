# Mosaico Page Topology

Target: `https://www.ilcapoproduction.com/project/mosaico/`

## Sections

1. Fixed navigation
- Position: fixed, top `40px` desktop, `20px` mobile, full width.
- Left: `CONTACTS` mailto link. Right: `MENU` button. Center: red logo mask linking home.
- Interaction model: hover/click. Menu opens a red full-screen projects overlay.

2. Hero project viewport
- Position: sticky, top `0`, height `100dvh`, width `100%`, overflow hidden.
- Background: poster image plus hidden/autoplay Vimeo video source. Desktop screenshot showed the poster frame; mobile shows a different video frame plus visible `PLAY` button.
- Center content: `BUCCELLATI`, `MOSAICO`, `BREN HERITAGE FILM`.
- Bottom-left desktop / bottom-center mobile: `INFO` button.
- Interaction model: INFO button opens credits overlay over the hero.

3. Footer / contacts panel
- Position: below the hero, black background, red type.
- Content: CONTACTS, email, FOLLOW, Instagram, copyright, VAT, credits link.
- Interaction model: static links with hover.

4. Menu overlay
- Full-screen red panel with black type.
- Large `ILCAPO` wordmark at top, `CONTACTS` left, `CLOSE` right.
- Project list: 11 project entries with index, thumbnail, client, title.
- Interaction model: click-driven open/close.

5. Info overlay
- Hero remains visible with dark overlay and changed background frame.
- Credits line appears across the lower center; bottom-left button changes from `INFO` to `CLOSE`.
- Interaction model: click-driven open/close.

## Assets

- Hero/poster: `public/images/mosaico/buccellati-hero.jpg`
- Logo mask: `public/images/mosaico/logo-anim-new.png`
- Menu thumbnails: `public/images/mosaico/menu-*.jpg`
- Video: remote Vimeo progressive MP4 retained as external URL to avoid committing a large binary.
