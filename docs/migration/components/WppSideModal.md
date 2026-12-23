# WppSideModal: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppSideModal` alone.

Kit and now: `WppSideModal` / `wpp-side-modal` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg` (`xl` and `2xl` unchanged).
- Remove slot `actions` (deprecated); pass the buttons as `actionsConfig` (an array of button configs). A child in `slot="actions"` is no longer drawn.

**Differences from the kit**

- **Mounted open, it opens fully; removed while open, it gives focus back**: a `WppSideModal` rendered with `open` already set (`{show && <WppSideModal open />}`) locks the page's scroll (with the backdrop) and remembers what had focus; the kit's acted only when `open` changed. One removed while open returns focus to what had it, unless the app has moved focus since.
- **Opening locks the page's scroll**: while a `WppSideModal` with the backdrop is open, by `open` or `openModal()`, the page behind does not scroll. The kit's lock never took effect (it ran before the modal was marked open), though closing still wrote `overflow: auto` to the page.
- **The page's own styles survive the scroll lock**: as [`WppModal`](./WppModal.md)'s.
- **One Escape closes one layer**: an Escape that closes a dropdown or tooltip inside the panel does not also emit `wppSideModalClose`, and with dialogs stacked only the top one emits it; the kit's emitted on every Escape, from every open dialog.
- **Every `ariaProps` key reaches the dialog**: `describedby` and the other keys become `aria-*` attributes on it; the kit passed only `role`, `labelledby` and `label`.
- **It stays a dialog whatever `ariaProps` holds**: as [`WppModal`](./WppModal.md)'s.
- **A scrolling body is a Tab stop**: as [`WppModal`](./WppModal.md)'s.
