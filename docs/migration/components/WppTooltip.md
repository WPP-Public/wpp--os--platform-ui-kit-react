# WppTooltip: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppTooltip` alone.

Kit and now: `WppTooltip` / `wpp-tooltip` (unchanged)

**To do**

- Remove `anchorTabIndex={0}` where the anchor must not be a Tab stop: 0 now makes the anchor focusable, with the focus ring, and its focus opens the tooltip (the kit ignored 0). Left out, the anchor takes no focus, as before.

**Differences from the kit**

- **A tooltip that only repeats its trigger's name does not describe it**: its text goes into the trigger's `aria-description` only when it adds something, so a truncation tooltip (a cut label's whole text) is not read twice. The kit's added it unless the trigger's description already held it, so a truncation tooltip was read twice.
