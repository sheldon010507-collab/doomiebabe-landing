# Mosaico Behaviors

## Navigation

- `CONTACTS` is a mailto link to `info@ilcapoproduction.com`.
- Center logo links to `/`.
- `MENU` opens a full-screen red overlay. After the opening transition settles, the right label changes to `CLOSE`.
- Hover text animation in the source duplicates each character and translates the copy upward/downward. The clone implements a lighter underline/opacity hover, preserving layout and click behavior.

## Hero

- The page is a one-viewport project hero with a sticky panel.
- Background media is a poster image plus a muted looping Vimeo MP4. The source video element is hidden on desktop in the inspected DOM, but the MP4 is prefetched and mobile exposes a `PLAY` button.
- Mobile layout keeps the same content stack but moves `INFO` to the bottom center and shows `PLAY` beneath the subtitle.

## Info Overlay

- Trigger: click the `INFO` button.
- Result: credits appear over the hero and the button label becomes `CLOSE`.
- Credits text: `DIRECTOR Yuri Ancarani`, `PRODUCTION Dugong Films`, `ASSISTANT DIRECTOR Virginia Garra`, `COMPOSITING Thomas Pilani`, `COLOR Augustus Color Srl`.

## Footer

- The footer sits after the hero. Original site locks body scrolling with a custom Lenis flow; the clone keeps standard scrolling so the contacts panel remains reachable and testable.
