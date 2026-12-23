# WppTag: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppTag` alone.

Kit and now: `WppTag` / `wpp-tag` (unchanged)

**To do**

- Remove prop `maxLabelLength` (deprecated; no replacement): the label is no longer cut at 30 characters (or any count); it is cut by width with an ellipsis and shown whole in a tooltip, so give the tag a `max-width` where a long label must not widen it.

**Differences from the kit**

- None beyond the To do list.
