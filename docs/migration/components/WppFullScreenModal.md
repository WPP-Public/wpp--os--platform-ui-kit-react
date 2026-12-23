# WppFullScreenModal: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppFullScreenModal` alone.

Kit and now: `WppFullScreenModal` / `wpp-full-screen-modal` (unchanged)

**To do**

- Remove slot `actions` (deprecated); pass the buttons as `actionsConfig` (`{ primaryButtonConfig, secondaryButtonConfig }`). A child in `slot="actions"` is no longer drawn.

**Differences from the kit**

- **Opening locks the page's scroll**, including when rendered with `open` already set; the kit's lock never took effect, and it acted only when `open` changed. Closing restores the body's own inline `overflow` and `padding-right` (the kit wrote `auto` and `0`), through the exported `applyBodyStylesIfNeeded`, shared with `WppModal` and `WppSideModal`.
- **Focus is captured on open and given back on close or removal**: rendered open, it notes what had focus; removed while open, it gives focus back unless the app has moved it since. The kit did neither.
- **One Escape closes one layer**: an Escape that closes a dropdown or tooltip inside does not also emit `wppFullScreenModalClose`, and with dialogs stacked only the top one emits it. The kit emitted on every Escape, from every open dialog.
- **Focus comes back with the keyboard ring only after a keyboard close**: the close button still closes with `reason: 'escapePress'` however it is pressed, but a pointer click on it gives focus back without a ring.
- **It is always a dialog**: with no `role` in `ariaProps` it keeps `role="dialog"`, and every `ariaProps` key (`describedby` …) becomes an `aria-*` attribute on it. The kit took its role only from `ariaProps` and passed only `role`, `labelledby` and `label`.
- **A scrolling body is a Tab stop** (`tabindex="0"`) while its content overflows, so the keyboard can scroll it.
- **The dialog is the page grid's width**, not 95% of the screen: 28 px from each side below 1366 px, 36 px from 1366, 38 px from 1440 and 54 px from 1920 (1812 px wide on a 1920 px screen); its height stays 90%. With no body, the action bar stays at the dialog's bottom; the kit's followed the header.
