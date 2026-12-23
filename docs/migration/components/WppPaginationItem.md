# WppPaginationItem: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppPaginationItem` alone.

Kit and now: `WppPaginationItem` / `wpp-pagination-item` (unchanged)

**To do**

- Focus the native button inside the root (`ref.current.querySelector('button')`): the root takes no focus.

**Differences from the kit**

- **The control is a native `<button type="button">` inside the root**, named by `pageLabel` and marked `aria-current="page"` when selected; the kit's host was itself the control (`role="button"`, `tabindex="0"`). A click, Enter and Space (on release) still emit `wppPageChange` once.
