# WppCardGroup: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppCardGroup` alone.

Kit and now: `WppCardGroup` / `wpp-card-group` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg`.

**Differences from the kit**

- **`wppFocus` fires when focus moves into the group and `wppBlur` when it leaves**, each with the browser's `focus` / `blur` event, and neither as focus moves between its cards. The kit's never fired.
- **Every `ariaProps` key reaches the group** (`describedby` …). The kit used only `labelledby` and `label`.
