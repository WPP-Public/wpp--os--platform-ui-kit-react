# WppAccordion: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppAccordion` alone.

Kit and now: `WppAccordion` / `wpp-accordion` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg`.
- Tests or CSS that used the fixed ids `expandable-button` / `expandable-panel` must select by role, or pass `ariaProps.labelledby` / `controls`: the ids are now generated per accordion.

**Differences from the kit**

- **The header row is 32 px tall at every size, with no margins**, and the expanded content starts right under it, with no space above or below. The kit's row grew with `size` between margins (34 px at `s`, 58 px at `l`), so an accordion is now shorter.
- **A `WppTag` in the `tags` slot follows the accordion's `disabled` both ways.** The kit set `disabled` on the tag but never cleared it when the accordion was enabled again.
