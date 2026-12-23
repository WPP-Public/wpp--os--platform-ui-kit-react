# WppModal: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppModal` alone.

Kit and now: `WppModal` / `wpp-modal` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`.
- Remove slot `actions`; pass the buttons as `actionsConfig` (`{ primaryButtonConfig, secondaryButtonConfig }`). A child with `slot="actions"` is not rendered.
- Tests asserting `overflow: auto` / `padding-right: 0` on the body after close must change: closing restores the body's own inline `overflow` and `padding-right`. Same for `WppSideModal` and `WppFullScreenModal`.

**Differences from the kit**

- **Opening locks the page's scroll**: while a `WppModal` is open the page behind does not scroll. The kit's lock never took effect. The lock adds the scrollbar's width to the body's padding instead of replacing it, and adds nothing when there is no scrollbar (also `WppSideModal` and `applyBodyStylesIfNeeded`).
- **Mounted open, it behaves as opened**: `{show && <WppModal open />}` locks the scroll and remembers what had focus (the kit's acted only when `open` changed). Removed while open, it gives focus back to what had it, unless the app has moved focus since.
- **One Escape closes one layer**: Escape that closes a dropdown or tooltip inside the modal does not also emit `wppModalClose`, and with stacked dialogs only the top one emits it. The kit's emitted on every Escape, from every open dialog.
- **Always `role="dialog"`** unless `ariaProps.role` says otherwise; the kit's took its role only from `ariaProps`, so `ariaProps={{ label: '…' }}` left no role.
- **Every `ariaProps` key reaches the dialog** as an `aria-*` attribute (`describedby` …); the kit passed only `role`, `labelledby` and `label`.
- **A scrolling body is a Tab stop** (`tabindex="0"` while its content overflows).
- **Scroll dividers show from the first render** in a modal mounted open; the kit's watched the body only after `open` changed.
