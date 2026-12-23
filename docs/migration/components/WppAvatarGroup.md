# WppAvatarGroup: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppAvatarGroup` alone.

Kit and now: `WppAvatarGroup` / `wpp-avatar-group` (unchanged)

**To do**

- `size` values: `s` → `sm` (the root keeps its `wpp-size-s` class).

**Differences from the kit**

- **`dropdownConfig`'s `onCreate` and `onDestroy` are called**, as its other options are. The kit replaced them with its own and never called the app's.
- **The `+N` avatar's name can be translated**: `locales` (`AvatarGroupLocalesType`, optional) holds `moreAvatarsLabel(count)`; the default is the kit's fixed `+<N> more list items with avatars`.
