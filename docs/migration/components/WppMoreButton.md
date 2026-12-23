# WppMoreButton: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppMoreButton` alone.

Kit and now: `WppMoreButton` / `wpp-more-button` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`.

**Differences from the kit**

- **Holding Enter or Space clicks it once**: key repeats are ignored; the kit's clicked on every repeat.
- **The button is 40 × 40 px at `md` and 32 × 32 px at `sm`**, its border inside the box; the kit's border sat outside, making it 42 × 42 and 34 × 34.
