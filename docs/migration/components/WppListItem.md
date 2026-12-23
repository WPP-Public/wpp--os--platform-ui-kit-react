# WppListItem: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppListItem` alone.

Kit and now: `WppListItem` / `wpp-list-item` (unchanged)

**To do**

- `labelTypography.type` / `captionTypography.type` take the Theme 2.0 style names (§3, *Theme 2.0*).

**Differences from the kit**

- **`--wpp-list-item-width` is still read** (the one per-component CSS setting kept, §3): it sets the row's and subtitle's width (`100%` fills the item), default 240 px. The kit's other list item settings (`--wpp-list-item-height`, `--wpp-list-item-padding`, its colours …) are not read.
- **An item with `multiple` is one Tab stop**: the item itself, where Enter and Space toggle it; its checkbox takes no focus. The kit's checkbox was a second Tab stop inside each item, unless the item had `role="option"` or `role="checkbox"`.
- **The subtitle is as wide as the row** (240 px or `--wpp-list-item-width`); the kit's was 8 px wider.
- **In a `WppInputSearch`, the option the arrow keys move to opens its truncated label's tooltip** (the option never takes focus, so the focus trigger cannot fire); it closes when the keys move on unless the pointer is over it. The kit's opened on hover only.
