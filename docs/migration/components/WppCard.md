# WppCard: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppCard` alone.

Kit and now: `WppCard` / `wpp-card` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg`.
- A clickable card (`interactive`) used as a toggle must pass `ariaProps.pressed` itself: the card no longer sets `aria-pressed` from `checked`.

**Differences from the kit**

- **Every `ariaProps` key reaches the root** as its `aria-*` attribute (`label`, `describedby` …). The kit read only `role`, `tabIndex` and `labelledby`, so an `ariaProps.label` named nothing.
- **A disabled clickable card is announced as disabled**: with `interactive` and `disabled`, the card (a button) takes `aria-disabled="true"`. The kit set it only on a selectable card showing its radio or checkbox.
- **The room kept beside the title for the actions button is the header wrapper's padding**: with something in `actions`, `.wpp-card__header` has 24 px of right padding. The kit padded the slotted title instead, so the title's own box (and a background the app gives it) is now narrower by that padding.
