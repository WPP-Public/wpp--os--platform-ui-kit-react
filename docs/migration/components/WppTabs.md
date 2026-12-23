# WppTabs: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppTabs` alone.

Kit and now: `WppTabs` / `wpp-tabs` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`.

**Differences from the kit**

- **The list is taller**: `md` is 40 px (the kit's 38 px), `sm` 36 px (the kit's 34 px); the divider and the selection bar sit inside its bottom 2 px, where the kit's sat under the tabs.
- **The 20 px between tabs is the row's own gap**, not a right margin on each tab but the last: a margin an app sets on a tab now adds to the 20 px, where in the kit it replaced it.
- **A list with no enabled tab selected keeps its first enabled tab in the Tab order** (its `value` names no tab, or a disabled one), so the keyboard can always reach it; the kit's then had no Tab stop.
- **The selection bar follows the selected tab when a tab changes width** (a counter or label arriving, a font loading); the kit's re-measured only when the list itself resized.
