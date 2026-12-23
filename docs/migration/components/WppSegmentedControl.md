# WppSegmentedControl: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppSegmentedControl` alone.

Kit and now: `WppSegmentedControl` / `wpp-segmented-control` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md` (type `SegmentedControlItemSize`).
- Tests that find the label by the id `segmented-control-label` must read the id from the tab list's `aria-labelledby`: it is now generated per control (`segmented-control-label-<suffix>`), so two controls never share it.

**Differences from the kit**

- **A control whose `value` names no item keeps its first enabled item in the Tab order**, so the keyboard can always reach it; the kit's then had no Tab stop at all.
- **`wppFocus` and `wppBlur` fire** as focus comes into the control and leaves it (each with the browser's `focus` / `blur` event), not while focus moves between its items; the kit's never fired them.
- **In a fixed-width control, items shrink to their share and cut a long label**: with `hugContentOff` and a `width`, a text item narrower than its label shows an ellipsis and the whole label in a tooltip on hover and keyboard focus. The kit's items kept their labels' width and overflowed the control.

**Props kept that do nothing**: `variant` (set `variant` (`text` or `icon`) on each item; it changed nothing in the kit either).
