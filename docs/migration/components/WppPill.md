# WppPill: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppPill` alone.

Kit and now: `WppPill` / `wpp-pill` (unchanged)

**To do**

- Remove prop `maxLength` (no replacement): a label too wide for the pill is cut by width with an ellipsis and shown whole in a tooltip (`showTooltipOnTruncate`).
- Remove prop `size` (no replacement): pills are always 32 px high.
- Remove type `PillSize` (no longer exported).

**Differences from the kit**

- **A pill without a remove icon is 2 px narrower** than the kit's: its border is inside its padding, where the kit added it on top. A removable pill keeps the kit's width.
