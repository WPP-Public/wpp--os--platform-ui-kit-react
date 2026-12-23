# WppPillGroup: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppPillGroup` alone.

Kit and now: `WppPillGroup` / `wpp-pill-group` (unchanged)

**To do**

- Remove prop `size` (no replacement): pills are always 32 px high.

**Differences from the kit**

- **The pills wrap onto new rows, 4 px apart both ways**; the kit kept them on one row that never wrapped, 8 px apart. The label takes a 28 px box with 8 px under it (the kit's had 4 px under it), so the pills start lower.
