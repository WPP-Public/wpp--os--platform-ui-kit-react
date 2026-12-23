# WppSegmentedControlItem: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppSegmentedControlItem` alone.

Kit and now: `WppSegmentedControlItem` / `wpp-segmented-control-item` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md` (type `SegmentedControlItemSize`).

**Differences from the kit**

- **A text item's cut label is shown whole in a tooltip**: in a fixed-width `WppSegmentedControl`, an item narrower than its label cuts it with an ellipsis and opens the tooltip on hover and on keyboard focus. Screen readers read the whole label either way. The kit's never cut its label.
- **A press on a disabled item leaves the focus where it was**; the kit's moved focus onto the disabled item, where the arrow keys did nothing.
