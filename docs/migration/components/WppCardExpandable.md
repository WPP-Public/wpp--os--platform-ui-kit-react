# WppCardExpandable: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppCardExpandable` alone.

Kit and now: `WppExpandableCard` / `wpp-expandable-card` → `WppCardExpandable` / `wpp-card-expandable`

**To do**

- Rename `WppExpandableCard` → `WppCardExpandable` (and `HTMLWppExpandableCardElement` → `HTMLWppCardExpandableElement`, `WppExpandableCardCustomEvent` → `WppCardExpandableCustomEvent`, `JSX.WppExpandableCard` / `Components.WppExpandableCard`, root class `.wpp-expandable-card` → `.wpp-card-expandable`).
- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg` (the root keeps its `wpp-size-s` / `wpp-size-m` / `wpp-size-l` classes).
- Types: `ExpandableCardSectionChangeEventDetail` → `CardExpandableSectionChangeEventDetail`.

**Differences from the kit**

- **The header row is 32 px tall at every size** (the card renders `WppAccordion`): a closed card is 38, 48 or 68 px tall at `sm`, `md` and `lg`. The kit's row fit its text between margins, so its closed `s` card was 36 px tall, and an open card's content starts up to 2 px higher now.
